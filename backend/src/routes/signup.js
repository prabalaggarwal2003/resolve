import express from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User, Organization, Otp } from '../models/index.js';
import { protect } from '../middleware/auth.js';
import { env } from '../config/env.js';
import {
  sendOtpEmail,
  generateOtp,
  hashOtp,
  verifyOtpHash,
  getOtpExpiry,
} from '../services/otpService.js';
import { validateEmail, validatePassword, validateName, validateOtp, sanitizeInput } from '../utils/validation.js';

const router = express.Router();
const generateToken = (id) => jwt.sign({ id }, env.jwtSecret, { expiresIn: env.jwtExpire });

const SIGNUP_TOKEN_PURPOSE = 'signup_verified';
const SIGNUP_SESSION_MS = 30 * 60 * 1000;

function generateOrgId() {
  return `ORG-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
}

function createSignupToken({ email, name }) {
  return jwt.sign(
    {
      purpose: SIGNUP_TOKEN_PURPOSE,
      email,
      name,
    },
    env.jwtSecret,
    { expiresIn: '30m' }
  );
}

function verifySignupToken(token) {
  if (!token || typeof token !== 'string') {
    const err = new Error('Account verification expired. Please verify your email again.');
    err.status = 400;
    throw err;
  }
  try {
    const payload = jwt.verify(token, env.jwtSecret);
    if (payload.purpose !== SIGNUP_TOKEN_PURPOSE || !payload.email || !payload.name) {
      const err = new Error('Invalid signup session. Please start again.');
      err.status = 400;
      throw err;
    }
    return payload;
  } catch (e) {
    if (e.status) throw e;
    const err = new Error('Account verification expired. Please verify your email again.');
    err.status = 400;
    throw err;
  }
}

// Step 1a: Send OTP for admin account (no organisation yet)
router.post('/send-admin-otp', async (req, res) => {
  try {
    const { name, email } = req.body;

    const nameError = validateName(name);
    if (nameError) return res.status(400).json({ message: nameError });

    const emailError = validateEmail(email);
    if (emailError) return res.status(400).json({ message: emailError });

    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: sanitizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    await Otp.deleteMany({ email: sanitizedEmail, purpose: 'signup' });

    const code = generateOtp();
    const codeHash = await hashOtp(code);
    const otpRecord = await Otp.create({
      email: sanitizedEmail,
      purpose: 'signup',
      codeHash,
      expiresAt: getOtpExpiry(),
      tempData: {
        name: sanitizedName,
      },
    });

    try {
      await sendOtpEmail(sanitizedEmail, code);
    } catch (sendErr) {
      await Otp.deleteOne({ _id: otpRecord._id });
      throw sendErr;
    }

    res.status(201).json({
      message: 'Verification code sent to your email',
      email: sanitizedEmail,
      nextStep: 'verify-admin-otp',
    });
  } catch (err) {
    console.error('Admin OTP error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Step 1b: Verify OTP + password + terms (does not create user or organisation yet)
router.post('/verify-admin-otp', async (req, res) => {
  try {
    const { email, code, password, acceptedTerms } = req.body;

    if (acceptedTerms !== true) {
      return res.status(400).json({ message: 'You must agree to the Terms of Service and Privacy Policy' });
    }

    const emailError = validateEmail(email);
    if (emailError) return res.status(400).json({ message: emailError });

    const otpError = validateOtp(code);
    if (otpError) return res.status(400).json({ message: otpError });

    const passwordError = validatePassword(password);
    if (passwordError) return res.status(400).json({ message: passwordError });

    const sanitizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: sanitizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const otp = await Otp.findOne({ email: sanitizedEmail, purpose: 'signup' }).sort({ createdAt: -1 });

    if (!otp) return res.status(400).json({ message: 'Invalid or expired code' });
    if (new Date() > otp.expiresAt) {
      await Otp.deleteOne({ _id: otp._id });
      return res.status(400).json({ message: 'Code expired' });
    }

    if (otp.tempData?.passwordHash) {
      return res.status(400).json({ message: 'Email already verified. Continue to create your organisation.' });
    }

    const codeValid = await verifyOtpHash(code, otp.codeHash);
    if (!codeValid) return res.status(400).json({ message: 'Invalid or expired code' });

    const name = otp.tempData?.name;
    if (!name) {
      return res.status(400).json({ message: 'Invalid OTP data - missing account information' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const sessionMarker = crypto.randomBytes(32).toString('hex');

    await Otp.deleteMany({ email: sanitizedEmail, purpose: 'signup' });
    await Otp.create({
      email: sanitizedEmail,
      purpose: 'signup',
      // Placeholder hash for a verified signup session (password lives in tempData until org creation)
      codeHash: await hashOtp(sessionMarker),
      expiresAt: new Date(Date.now() + SIGNUP_SESSION_MS),
      tempData: {
        name,
        passwordHash,
      },
    });

    const signupToken = createSignupToken({ email: sanitizedEmail, name });

    res.json({
      message: 'Email verified. Continue to create your organisation.',
      signupToken,
      email: sanitizedEmail,
      name,
      nextStep: 'create-organization',
    });
  } catch (err) {
    console.error('Admin OTP verification error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Step 2: Create organisation + admin account after email verification
router.post('/create-organization', async (req, res) => {
  try {
    const { signupToken, orgName, industry, companySize, country, region } = req.body;

    if (!orgName?.trim()) {
      return res.status(400).json({ message: 'Organization name required' });
    }

    let payload;
    try {
      payload = verifySignupToken(signupToken);
    } catch (err) {
      return res.status(err.status || 400).json({ message: err.message });
    }

    const existingUser = await User.findOne({ email: payload.email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const verifiedSession = await Otp.findOne({ email: payload.email, purpose: 'signup' }).sort({ createdAt: -1 });
    if (!verifiedSession?.tempData?.passwordHash || !verifiedSession.tempData?.name) {
      return res.status(400).json({ message: 'Account verification expired. Please verify your email again.' });
    }
    if (new Date() > verifiedSession.expiresAt) {
      await Otp.deleteOne({ _id: verifiedSession._id });
      return res.status(400).json({ message: 'Account verification expired. Please verify your email again.' });
    }

    const orgId = generateOrgId();
    const org = await Organization.create({
      orgId,
      name: orgName.trim(),
      industry: industry || undefined,
      companySize: companySize || undefined,
      country: country?.trim() || undefined,
      region: region?.trim() || undefined,
    });

    let user;
    try {
      user = await User.create({
        email: payload.email,
        passwordHash: verifiedSession.tempData.passwordHash,
        name: verifiedSession.tempData.name || payload.name,
        role: 'super_admin',
        emailVerified: true,
        organizationId: org._id,
        onboardingComplete: true,
      });
    } catch (createUserErr) {
      await Organization.deleteOne({ _id: org._id });
      throw createUserErr;
    }

    await Otp.deleteMany({ email: payload.email, purpose: 'signup' });

    const token = generateToken(user._id);
    const userWithOrg = await User.findById(user._id)
      .select('-passwordHash')
      .populate('organizationId', 'name orgId industry companySize country')
      .lean();

    res.status(201).json({
      message: 'Organisation and administrator created successfully',
      token,
      user: userWithOrg,
      organization: {
        id: org._id,
        orgId: org.orgId,
        name: org.name,
        industry: org.industry,
        companySize: org.companySize,
        country: org.country,
      },
      redirectTo: '/onboarding',
    });
  } catch (err) {
    console.error('Organization creation error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Legacy routes - keep for compatibility but redirect to new flow
router.post('/account', async (req, res) => {
  return res.status(301).json({
    message: 'Please use the new signup flow',
    newFlow: 'send-admin-otp',
  });
});

router.post('/verify-otp', async (req, res) => {
  return res.status(301).json({
    message: 'Please use the new signup flow',
    newFlow: 'send-admin-otp',
  });
});

router.post('/organization', protect, async (req, res) => {
  return res.status(301).json({
    message: 'Please use the new signup flow',
    newFlow: 'send-admin-otp',
  });
});

router.post('/preferences', protect, async (req, res) => {
  return res.status(301).json({
    message: 'Please use the new signup flow',
    newFlow: 'send-admin-otp',
  });
});

// Resend OTP endpoint
router.post('/resend-otp', async (req, res) => {
  try {
    const { email, name } = req.body;

    const emailError = validateEmail(email);
    if (emailError) return res.status(400).json({ message: emailError });

    const sanitizedEmail = email.toLowerCase().trim();

    const existingVerifiedUser = await User.findOne({
      email: sanitizedEmail,
      emailVerified: true,
    });
    if (existingVerifiedUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const existingOtp = await Otp.findOne({ email: sanitizedEmail, purpose: 'signup' }).sort({ createdAt: -1 });
    let sanitizedName = existingOtp?.tempData?.name;
    if (!sanitizedName && name) {
      const nameError = validateName(name);
      if (nameError) return res.status(400).json({ message: nameError });
      sanitizedName = sanitizeInput(name);
    }
    if (!sanitizedName) {
      return res.status(400).json({ message: 'Please enter your name and request a new code' });
    }

    await Otp.deleteMany({ email: sanitizedEmail, purpose: 'signup' });

    const code = generateOtp();
    const codeHash = await hashOtp(code);
    const otpRecord = await Otp.create({
      email: sanitizedEmail,
      purpose: 'signup',
      codeHash,
      expiresAt: getOtpExpiry(),
      tempData: { name: sanitizedName },
    });

    try {
      await sendOtpEmail(sanitizedEmail, code);
    } catch (sendErr) {
      await Otp.deleteOne({ _id: otpRecord._id });
      throw sendErr;
    }

    res.json({
      message: 'New verification code sent to your email',
    });
  } catch (err) {
    console.error('Resend OTP error:', err);
    res.status(500).json({ message: 'Failed to resend code. Please try again.' });
  }
});

export default router;

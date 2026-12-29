import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { Organization, User } from '../models/index.js';
import { protect } from '../middleware/auth.js';
import { isSuperAdmin } from '../services/permissionResolver.js';
import { getOrganizationSubscriptionStatus } from '../services/organizationSubscriptionService.js';
import { logAudit, getRequestMetadata, AUDIT_RESOURCES } from '../services/auditService.js';

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Plans mapping
const PLANS = {
  pro_monthly: 'plan_U7BGGtivtroFbX',
  pro_annual: 'plan_U7BHFxznXEvioa',
  premium_monthly: 'plan_U7BMuxulmZCtRL',
  premium_annual: 'plan_U7BONqpuZpUWJv',
};

const PRICES = {
  pro_monthly: 149900, // ₹1,499
  pro_annual: 1509900, // ₹15,099
  premium_monthly: 349900, // ₹3,499
  premium_annual: 3549900, // ₹35,499
};

// Tier limits
const TIER_LIMITS = {
  free: { assets: 50, users: 5 },
  pro: { assets: 200, users: 10 },
  premium: { assets: 1000, users: 20 },
};

/**
 * POST /api/payments/create-order
 * Create a Razorpay order for subscription upgrade
 */
router.post('/create-order', protect, async (req, res) => {
  try {
    if (!isSuperAdmin(req.user)) {
      return res.status(403).json({ message: 'Only Super Admin can manage subscriptions' });
    }

    const { tier, planType } = req.body;

    console.log('[PAYMENT] Create order request:', { tier, planType, orgId: req.user.organizationId });

    if (!['pro', 'premium'].includes(tier)) {
      return res.status(400).json({ message: 'Invalid tier' });
    }
    if (!['monthly', 'annual'].includes(planType)) {
      return res.status(400).json({ message: 'Invalid plan type' });
    }

    const org = await Organization.findById(req.user.organizationId);
    if (!org) {
      console.log('[PAYMENT] Organization not found');
      return res.status(404).json({ message: 'Organization not found' });
    }

    // Get amount in paise (1 rupee = 100 paise)
    const amount = PRICES[`${tier}_${planType}`];
    if (!amount) {
      console.log('[PAYMENT] Plan not found:', `${tier}_${planType}`);
      return res.status(400).json({ message: 'Plan not found' });
    }

    console.log('[PAYMENT] Creating Razorpay order:', { amount, tier, planType });

    let order;
    try {
      // Receipt must be max 40 chars - use org ID last 8 chars + timestamp last 8 digits
      const receiptId = `${org._id.toString().slice(-8)}-${Date.now().toString().slice(-8)}`;

      order = await razorpay.orders.create({
        amount: amount,
        currency: 'INR',
        receipt: receiptId,
        notes: {
          tier,
          planType,
          organizationId: org._id.toString(),
        },
      });
    } catch (razorpayErr) {
      console.error('[PAYMENT] Razorpay API error:', razorpayErr);
      return res.status(500).json({
        message: `Razorpay error: ${razorpayErr.message || 'Failed to create order'}`,
        details: razorpayErr.description || razorpayErr.error?.description
      });
    }

    console.log('[PAYMENT] Order created:', { orderId: order.id });
    res.json({ orderId: order.id });
  } catch (err) {
    console.error('[PAYMENT] Order creation error:', err);
    res.status(500).json({ message: err.message || 'Failed to create order' });
  }
});

/**
 * POST /api/payments/verify-payment
 * Verify Razorpay payment and activate subscription
 */
router.post('/verify-payment', protect, async (req, res) => {
  try {
    if (!isSuperAdmin(req.user)) {
      return res.status(403).json({ message: 'Only Super Admin can manage subscriptions' });
    }

    // Any tier or planType in the body is ignored: the plan comes from the order below.
    const { orderId, paymentId, signature } = req.body;

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      console.error('[PAYMENT] RAZORPAY_KEY_SECRET is not set');
      return res.status(500).json({ message: 'Payment verification is not configured' });
    }

    // Verify signature
    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Fetch payment details from Razorpay
    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.status !== 'captured') {
      return res.status(400).json({ message: 'Payment not captured' });
    }

    // The order was created by our server, so its notes say what was actually paid for.
    const order = await razorpay.orders.fetch(orderId);
    const { tier, planType, organizationId } = order.notes || {};
    if (payment.order_id !== order.id || !PRICES[`${tier}_${planType}`]) {
      return res.status(400).json({ message: 'Payment does not match a subscription order' });
    }
    if (organizationId !== String(req.user.organizationId)) {
      return res.status(403).json({ message: 'This payment belongs to another organization' });
    }

    const org = await Organization.findById(req.user.organizationId);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    // Update organization subscription
    org.subscriptionTier = tier;
    org.subscriptionPlan = planType;
    org.razorpaySubscriptionId = paymentId; // Store payment ID for reference
    // Count from the payment date, so resubmitting an old payment cannot extend the plan.
    const paidAt = new Date(payment.created_at * 1000);
    org.subscriptionStartDate = paidAt;
    // Set expiry based on plan type
    const expiry = new Date(paidAt);
    if (planType === 'monthly') {
      expiry.setMonth(expiry.getMonth() + 1);
    } else {
      expiry.setFullYear(expiry.getFullYear() + 1);
    }
    org.subscriptionEndDate = expiry;
    org.cancelAtPeriodEnd = false;
    org.cancelledAt = undefined;
    await org.save();

    // Log audit
    await logAudit(req.user._id, 'subscription_upgraded', AUDIT_RESOURCES.ORGANIZATION, org._id, {
      resourceName: org.name,
      description: `Upgraded to ${tier} plan (${planType}) - Payment ID: ${paymentId}`,
      severity: 'medium',
      ...getRequestMetadata(req),
    });

    res.json({
      message: `Successfully upgraded to ${tier} plan`,
      tier: org.subscriptionTier,
      plan: org.subscriptionPlan,
    });
  } catch (err) {
    console.error('Payment verification error:', err);
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET /api/payments/subscription-status
 * Get current subscription status (returns free if expired)
 */
router.get('/subscription-status', protect, async (req, res) => {
  try {
    const org = await Organization.findById(req.user.organizationId);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    res.json(getOrganizationSubscriptionStatus(org));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/payments/cancel-subscription
 * Schedule cancel at period end — paid features stay until subscriptionEndDate.
 */
router.post('/cancel-subscription', protect, async (req, res) => {
  try {
    if (!isSuperAdmin(req.user)) {
      return res.status(403).json({ message: 'Only Super Admin can manage subscriptions' });
    }

    const org = await Organization.findById(req.user.organizationId);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    const now = new Date();
    const isPaid = org.subscriptionTier && org.subscriptionTier !== 'free';
    const stillActive = Boolean(org.subscriptionEndDate && org.subscriptionEndDate > now);

    if (!isPaid || !stillActive) {
      return res.status(400).json({ message: 'No active paid subscription to cancel' });
    }

    if (org.cancelAtPeriodEnd) {
      return res.status(400).json({ message: 'Subscription is already set to cancel at period end' });
    }

    org.cancelAtPeriodEnd = true;
    org.cancelledAt = now;
    await org.save();

    await logAudit(req.user._id, 'subscription_cancelled', AUDIT_RESOURCES.ORGANIZATION, org._id, {
      resourceName: org.name,
      description: `Cancellation scheduled at period end (${org.subscriptionEndDate.toISOString()})`,
      severity: 'medium',
      ...getRequestMetadata(req),
    });

    res.json({
      message: 'Subscription will cancel at the end of the current period',
      ...getOrganizationSubscriptionStatus(org),
    });
  } catch (err) {
    console.error('Subscription cancellation error:', err);
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/payments/reactivate-subscription
 * Undo a scheduled cancel while the paid period is still active.
 */
router.post('/reactivate-subscription', protect, async (req, res) => {
  try {
    if (!isSuperAdmin(req.user)) {
      return res.status(403).json({ message: 'Only Super Admin can manage subscriptions' });
    }

    const org = await Organization.findById(req.user.organizationId);
    if (!org) return res.status(404).json({ message: 'Organization not found' });

    const now = new Date();
    const stillActive = Boolean(
      org.subscriptionTier &&
        org.subscriptionTier !== 'free' &&
        org.subscriptionEndDate &&
        org.subscriptionEndDate > now
    );

    if (!org.cancelAtPeriodEnd || !stillActive) {
      return res.status(400).json({
        message: 'This subscription cannot be reactivated. Subscribe again after the period ends.',
      });
    }

    org.cancelAtPeriodEnd = false;
    org.cancelledAt = undefined;
    await org.save();

    await logAudit(req.user._id, 'subscription_reactivated', AUDIT_RESOURCES.ORGANIZATION, org._id, {
      resourceName: org.name,
      description: 'Scheduled cancellation was cancelled — subscription remains active until period end',
      severity: 'low',
      ...getRequestMetadata(req),
    });

    res.json({
      message: 'Subscription reactivated',
      ...getOrganizationSubscriptionStatus(org),
    });
  } catch (err) {
    console.error('Subscription reactivation error:', err);
    res.status(500).json({ message: err.message });
  }
});

export default router;






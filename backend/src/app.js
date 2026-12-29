import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { auth, signup, health, assets, issues, dashboard, notifications, users, locations, locationTypes, departments, publicRoutes, organization, warrantyChecks, auditLogs, assetHealth, testNotifications, qrPdf, depreciation, kpis, homeDashboard, vendors, invoices, reports, payments, testPayments, orgRoles, assetTemplates, assetGroups, budgets, procurement, budgetDashboard, insights, reportStudio, businessPartners, assetImport } from './routes/index.js';

const app = express();

// Handle CORS with multiple origins
const allowedOrigins = [
  env.frontendUrl,
  env.frontendUrl?.replace(/\/$/, ''), // Remove trailing slash
  env.frontendUrl?.replace(/\/$/, '') + '/', // Add trailing slash if missing
  // Development origins
  'http://localhost:3000',
  'http://localhost:3000/',
  'https://localhost:3000',
  'https://localhost:3000/',
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
/** Report Studio logo uploads are base64 data URLs (~1.4× file size); default 100kb is too small. */
app.use(express.json({ limit: '2mb' }));

app.use('/api/health', health);
app.use('/api/public', publicRoutes);
app.use('/api/auth', auth);
app.use('/api/auth/signup', signup);
app.use('/api/organization', organization);
app.use('/api/assets', assets);
app.use('/api/asset-import', assetImport);
app.use('/api/asset-templates', assetTemplates);
app.use('/api/asset-groups', assetGroups);
app.use('/api/issues', issues);
app.use('/api/dashboard', dashboard);
app.use('/api/notifications', notifications);
app.use('/api/users', users);
app.use('/api/org-roles', orgRoles);
app.use('/api/locations', locations);
app.use('/api/location-types', locationTypes);
app.use('/api/departments', departments);
app.use('/api/warranty-checks', warrantyChecks);
app.use('/api/audit-logs', auditLogs);
app.use('/api/asset-health', assetHealth);
app.use('/api/test-notifications', testNotifications);
app.use('/api/qr-pdf', qrPdf);
app.use('/api/depreciation', depreciation);
app.use('/api/kpis', kpis);
app.use('/api/home-dashboard', homeDashboard);
app.use('/api/vendors', vendors);
app.use('/api/business-partners', businessPartners);
app.use('/api/invoices', invoices);
app.use('/api/reports', reports);
app.use('/api/report-studio', reportStudio);
app.use('/api/payments', payments);
/** Grants plans without payment. Opt-in for local testing only; never enable on a live server. */
if (env.enableTestPayments) app.use('/api/test-payments', testPayments);
app.use('/api/budgets', budgets);
app.use('/api/procurement', procurement);
app.use('/api/budget-dashboard', budgetDashboard);
app.use('/api/insights', insights);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

export default app;

import type { HelpSection } from '../types';

export const usersSettings: HelpSection = {
  id: 'users-settings',
  title: 'Users, settings & account',
  description: 'Your profile and security, notifications, users and roles, organisation settings, plans and audit logs.',
  icon: '⚙️',
  routes: [
    '/dashboard/profile',
    '/dashboard/notifications',
    '/dashboard/roles',
    '/dashboard/organization',
    '/dashboard/subscriptions',
    '/dashboard/audit',
  ],
  topics: [
    {
      id: 'your-profile',
      title: 'Your profile',
      summary: 'Update your name, phone, job title and time zone.',
      keywords: ['profile', 'account', 'name', 'phone', 'time zone', 'my details'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Click Profile in the menu (under Settings).',
            'Under Account details, update your name, phone number, job title or time zone.',
            'Click Save changes.',
          ],
        },
        {
          type: 'text',
          text: 'Your profile also shows how many assets and users your organisation is using out of your plan’s limit.',
        },
        {
          type: 'note',
          text: 'Your email address cannot be changed here.',
        },
      ],
      links: [{ label: 'Open Profile', href: '/dashboard/profile', public: true }],
    },
    {
      id: 'change-password',
      title: 'Change or reset your password',
      summary: 'Change it from your profile, or reset it if you have forgotten it.',
      keywords: ['password', 'change password', 'forgot password', 'reset password'],
      blocks: [
        {
          type: 'steps',
          title: 'Change your password',
          steps: [
            'Open Profile.',
            'Under Security, click Change password.',
            'Enter your current password, then your new password twice.',
            'Click Update password.',
          ],
        },
        {
          type: 'text',
          text: 'Your new password must be 8 to 128 characters and include an uppercase letter, a lowercase letter, a number and a special character.',
        },
        {
          type: 'steps',
          title: 'Forgot your password?',
          steps: [
            'On the sign-in page, click Forgot password?',
            'Enter your email and click Send verification code.',
            'Enter the 6-digit code from your email and click Verify code.',
            'Choose a new password and click Update password.',
          ],
        },
      ],
      links: [{ label: 'Open Profile', href: '/dashboard/profile', public: true }],
    },
    {
      id: 'two-factor',
      title: 'Two-factor authentication (2FA)',
      summary: 'Add a second step to sign in using an authenticator app.',
      keywords: ['2fa', 'two factor', 'authenticator', 'recovery codes', 'security'],
      blocks: [
        {
          type: 'steps',
          title: 'Turn on 2FA',
          steps: [
            'Open Profile and find Two-factor authentication under Security.',
            'Click Enable 2FA and confirm your password.',
            'Scan the QR code with an authenticator app, such as Google Authenticator, Microsoft Authenticator or Authy.',
            'Type the 6-digit code from the app and click Verify & enable.',
            'Save your recovery codes somewhere safe. Each code works once and they are not shown again.',
          ],
        },
        {
          type: 'text',
          text: 'From then on, after your password you will be asked for the code from your app. If you lose your phone, click “Use a recovery code instead” when signing in.',
        },
        {
          type: 'tip',
          text: 'Running low on recovery codes? Click Regenerate recovery codes to get a new set.',
        },
      ],
      links: [{ label: 'Open Profile', href: '/dashboard/profile', public: true }],
    },
    {
      id: 'notifications',
      title: 'Notifications',
      summary: 'Updates about issues assigned to you, maintenance and warranties.',
      keywords: ['notifications', 'alerts', 'mark as read', 'unread'],
      blocks: [
        {
          type: 'list',
          items: [
            'You get notifications such as a new issue assigned to you, an asset going under maintenance, overdue maintenance and warranties expiring or expired.',
            'Notifications are grouped into Today, Yesterday, This Week and Older.',
            'Click View Details to open the related page.',
            'Click Mark read on one notification, or Mark all as read.',
          ],
        },
      ],
      links: [{ label: 'Open Notifications', href: '/dashboard/notifications', public: true }],
    },
    {
      id: 'roles-and-permissions',
      title: 'Roles and permissions explained',
      summary: 'Roles decide which pages each person can see and change.',
      keywords: ['role', 'permissions', 'access', 'read only', 'read and write', 'cannot see page'],
      blocks: [
        {
          type: 'text',
          text: 'Every user has one role. A role is a list of pages (tabs) the person can use. For each page, the role gives either Read only or Read & write access.',
        },
        {
          type: 'list',
          items: [
            'Read only — you can see the page but not change anything.',
            'Read & write — you can add, edit and delete on that page.',
            'Pages a role does not include are hidden from the menu.',
            'For Issues, a role can also turn individual ticket actions on or off, such as Assign, Change status, Resolve or Close.',
            'Profile is always available to everyone.',
          ],
        },
        {
          type: 'note',
          text: 'If you need access to a page, ask a person who manages Users & Roles in your organisation.',
        },
      ],
    },
    {
      id: 'create-a-role',
      title: 'Create a role',
      summary: 'Choose which pages a group of people can use.',
      keywords: ['create role', 'new role', 'custom role', 'edit role', 'ticket permissions'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Users & Roles and click + Create role.',
            'Enter a Role name, such as “Store Manager”, and an optional description.',
            'Tick each page this role can use.',
            'For each ticked page, choose Read only or Read & write.',
            'If you tick Issues, choose the Ticket permissions this role should have.',
            'Click Create role.',
          ],
        },
        {
          type: 'tip',
          text: 'A role must include at least one page. A role cannot be deleted while users still have it.',
        },
      ],
      links: [{ label: 'Go to Users & Roles', href: '/dashboard/roles', tab: 'roles' }],
    },
    {
      id: 'add-users',
      title: 'Add and manage users',
      summary: 'Invite your team and give each person a role.',
      keywords: ['add user', 'invite', 'team', 'new user', 'remove user', 'department'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Users & Roles and click + Add user.',
            'Enter the person’s email and name.',
            'Choose their Role.',
            'Optionally choose a Department to limit them to that department’s assets and issues.',
            'Optionally choose an Organization address as their workplace.',
            'Set a Temporary password and share it with them.',
            'Click Add user. They can sign in straight away.',
          ],
        },
        {
          type: 'list',
          items: [
            'Click Edit to change a user’s name, role, department or address.',
            'Click Delete to remove a user. You cannot remove your own account.',
            'Ask new users to change their temporary password from their Profile.',
          ],
        },
        {
          type: 'note',
          text: 'Your plan decides how many users you can have: Free 5, Pro 10, Premium 20.',
        },
      ],
      links: [{ label: 'Go to Users & Roles', href: '/dashboard/roles', tab: 'roles' }],
    },
    {
      id: 'organization-settings',
      title: 'Organisation settings',
      summary: 'Your organisation’s name, currency, time zone, addresses and contacts.',
      keywords: ['organization', 'organisation', 'company', 'currency', 'timezone', 'address', 'gstin', 'custom fields'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Organization and click Edit organization.',
            'Update details such as name, website, industry, time zone, currency and GSTIN.',
            'Click Add contact to add key people. Tick Primary contact for the main one.',
            'Click Add address to add offices and warehouses. These addresses can be assigned to users.',
            'Add custom fields if you want to record anything else.',
            'Click Save changes.',
          ],
        },
        {
          type: 'note',
          text: 'Changing the currency changes how money is shown across resolve, including budgets, partners and invoices.',
        },
      ],
      links: [{ label: 'Go to Organization', href: '/dashboard/organization', tab: 'organization' }],
    },
    {
      id: 'subscription',
      title: 'Plans and billing',
      summary: 'What each plan includes, and how to upgrade.',
      keywords: ['subscription', 'plan', 'billing', 'upgrade', 'pricing', 'free', 'pro', 'premium', 'payment'],
      blocks: [
        {
          type: 'list',
          title: 'Plans',
          items: [
            'Free — up to 50 assets and 5 users, with asset tracking, issue reporting, locations and departments.',
            'Pro — up to 200 assets and 10 users, and adds KPIs & Metrics, Depreciation, Business Partners, Budgets and Insights.',
            'Premium — up to 1000 assets and 20 users, with everything in Pro.',
          ],
        },
        {
          type: 'steps',
          title: 'Upgrade your plan',
          steps: [
            'Go to Subscriptions.',
            'Choose Monthly or Annual.',
            'Click Upgrade to Pro or Upgrade to Premium.',
            'Complete the payment in the window that opens.',
          ],
        },
        {
          type: 'note',
          text: 'Only the organisation’s super admin can upgrade or change the plan. If your plan expires, Free plan limits apply.',
        },
      ],
      links: [{ label: 'Go to Subscriptions', href: '/dashboard/subscriptions', tab: 'subscriptions' }],
    },
    {
      id: 'audit-logs',
      title: 'Audit logs',
      summary: 'A record of who did what, and when.',
      keywords: ['audit', 'logs', 'history', 'activity', 'compliance', 'export'],
      blocks: [
        {
          type: 'list',
          items: [
            'Audit Logs list actions such as creating, editing and deleting records, sign-ins and downloads.',
            'Each entry shows the time, the user, the action, what it affected and what changed.',
            'Filter by resource, action, severity, dates, or search.',
            'Click Export CSV to download the logs that match your filters.',
          ],
        },
      ],
      links: [{ label: 'Go to Audit Logs', href: '/dashboard/audit', tab: 'audit' }],
    },
  ],
};

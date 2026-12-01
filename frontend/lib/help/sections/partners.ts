import type { HelpSection } from '../types';

export const businessPartners: HelpSection = {
  id: 'business-partners',
  title: 'Business partners & procurement',
  description: 'Vendors, suppliers and service companies, plus their contacts, invoices, contracts, purchases and budgets.',
  icon: '🏢',
  routes: ['/dashboard/partners', '/dashboard/vendors', '/dashboard/budgets'],
  topics: [
    {
      id: 'what-are-partners',
      title: 'What is a business partner?',
      summary: 'Any outside company you work with — vendors, suppliers, manufacturers and more.',
      keywords: ['vendor', 'supplier', 'partner', 'manufacturer', 'contractor'],
      blocks: [
        {
          type: 'text',
          text: 'A business partner is an outside organisation you deal with. “Vendor” is one type of partner. Others include Supplier, Manufacturer, Contractor, Service Provider and Maintenance Partner.',
        },
        {
          type: 'list',
          title: 'For each partner you can keep',
          items: [
            'Company details, tax, registration, bank and payment terms.',
            'Contacts and addresses.',
            'Invoices and contracts.',
            'The assets linked to them, and the purchases made from them.',
            'Notes, tags and a full activity log.',
          ],
        },
        {
          type: 'list',
          title: 'Tabs at the top of Business Partners',
          items: [
            'Dashboard — key numbers and charts about your partners.',
            'All Partners — the full list.',
            'All Contracts, All Purchases, All Invoices — everything across all partners.',
            'Activity — who changed what, and when.',
            'Settings — types, categories, statuses and more.',
          ],
        },
      ],
      links: [{ label: 'Go to Business Partners', href: '/dashboard/partners', tab: 'businessPartners' }],
    },
    {
      id: 'add-a-partner',
      title: 'Add a partner',
      summary: 'Create a new vendor or supplier.',
      keywords: ['add vendor', 'new partner', 'create partner', 'add supplier'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Business Partners and open All Partners.',
            'Click + Add partner.',
            'Enter the Company name. This is the only required field.',
            'Choose the Partner type, Category and Status.',
            'Add the primary contact, address, tax, bank and payment details if you have them.',
            'Click Create partner. The new partner’s profile opens.',
          ],
        },
        {
          type: 'tip',
          text: 'A partner code (such as BP-0001) is created for you. You can add missing details later from the profile.',
        },
      ],
      links: [{ label: 'All Partners', href: '/dashboard/partners/list', tab: 'businessPartners' }],
    },
    {
      id: 'edit-a-partner',
      title: 'Edit a partner’s profile',
      summary: 'Update details section by section, and add notes and tags.',
      keywords: ['edit partner', 'update vendor', 'profile', 'notes', 'tags', 'bank', 'tax'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open All Partners and click View on the partner.',
            'Find the section you want to change, such as General information or Bank details.',
            'Click the ✎ icon next to the section title.',
            'Make your changes and click Save.',
          ],
        },
        {
          type: 'list',
          items: [
            'Add a tag by typing in the Tags section and clicking Add.',
            'Add a note by typing in the Notes section and clicking Post.',
            'The currency always follows your organisation’s currency.',
          ],
        },
        {
          type: 'steps',
          title: 'Delete a partner',
          steps: [
            'Open the partner and click Delete.',
            'Confirm. A partner that still has assets linked to it cannot be deleted — move those assets to another partner first.',
          ],
        },
      ],
      links: [{ label: 'All Partners', href: '/dashboard/partners/list', tab: 'businessPartners' }],
    },
    {
      id: 'contacts-and-addresses',
      title: 'Partner contacts and addresses',
      summary: 'Keep the right people and places for every partner.',
      keywords: ['contact', 'phone', 'email', 'address', 'primary contact'],
      blocks: [
        {
          type: 'steps',
          title: 'Add a contact',
          steps: [
            'Open the partner and go to the Contacts section.',
            'Click the ✎ icon to start editing.',
            'Fill in Name and any other details. Tick Primary for the main contact.',
            'Click Add contact, then Done.',
          ],
        },
        {
          type: 'text',
          text: 'Addresses work the same way in the Addresses section. Choose a Type, such as Billing Address or Warehouse, and click Add address.',
        },
      ],
      links: [{ label: 'All Partners', href: '/dashboard/partners/list', tab: 'businessPartners' }],
    },
    {
      id: 'invoices',
      title: 'Record an invoice',
      summary: 'Keep track of what you owe each partner and what has been paid.',
      keywords: ['invoice', 'bill', 'payment', 'paid', 'due', 'balance'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the partner and go to the Invoices section.',
            'Click Add invoice.',
            'Enter the Invoice #, Invoice date and Total amount. Add the due date, amount paid, status and payment method if known.',
            'Click Create invoice.',
          ],
        },
        {
          type: 'list',
          items: [
            'Click any invoice row to see its full details. Click Edit to update it, for example when it is paid.',
            'The balance is worked out for you from the total and the amount paid.',
            'Use All Invoices to see and filter invoices across every partner.',
          ],
        },
        {
          type: 'note',
          text: 'resolve stores the invoice details. Uploading invoice files is not available at the moment.',
        },
      ],
      links: [
        { label: 'All Invoices', href: '/dashboard/partners/invoices', tab: 'businessPartners' },
        { label: 'All Partners', href: '/dashboard/partners/list', tab: 'businessPartners' },
      ],
    },
    {
      id: 'contracts',
      title: 'Record a contract',
      summary: 'Track contract dates, renewals and reminders.',
      keywords: ['contract', 'agreement', 'renewal', 'expiry', 'amc'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the partner and go to the Contracts section.',
            'Enter the Contract #, Title, Status, Start and End dates.',
            'Add a Renewal date and how many Reminder days before it you want to be reminded.',
            'Tick Auto renewal if the contract renews by itself.',
            'Click Add contract.',
          ],
        },
        {
          type: 'tip',
          text: 'On All Contracts, use “Expiring within” to see contracts ending in the next 30, 60 or 90 days.',
        },
        {
          type: 'note',
          text: 'resolve stores the contract details. Uploading contract documents is not available at the moment.',
        },
      ],
      links: [{ label: 'All Contracts', href: '/dashboard/partners/contracts', tab: 'businessPartners' }],
    },
    {
      id: 'link-assets',
      title: 'Link assets to a partner',
      summary: 'Show who sold, maintains or installed each asset.',
      keywords: ['link asset', 'relationship', 'purchased from', 'maintained by', 'assets linked'],
      blocks: [
        {
          type: 'text',
          text: 'Assets are linked to partners from the asset, not from the partner.',
        },
        {
          type: 'steps',
          steps: [
            'Open the asset and click Edit.',
            'In Partner relationships, click Add partner.',
            'Choose the partner and the Relationship, such as Purchased From, Maintained By or Installed By.',
            'Add more rows if several partners are involved. The first one is the primary partner.',
            'Click Save changes and give a reason.',
          ],
        },
        {
          type: 'tip',
          text: 'Open the partner’s profile and scroll to Assets to see every asset linked to them.',
        },
        {
          type: 'note',
          text: 'Only partners with the status Active can be chosen.',
        },
      ],
      links: [
        { label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' },
        { label: 'All Partners', href: '/dashboard/partners/list', tab: 'businessPartners' },
      ],
    },
    {
      id: 'purchases',
      title: 'Record a purchase (procurement)',
      summary: 'Track a purchase from planning to the assets it created.',
      keywords: ['purchase', 'procurement', 'po', 'purchase order', 'buy', 'order'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Budgets & Procurement and open the Procurement tab.',
            'Click + New purchase.',
            'Enter the PO number, Invoice number, Vendor and Purchase date.',
            'Choose the Budget it is paid from, if any.',
            'Enter the Amount, Tax, Discount and Shipping. The total is worked out for you.',
            'Choose the Lifecycle stage (such as Planned Purchase, Ordered or Received) and the Payment status.',
            'Click Create.',
          ],
        },
        {
          type: 'tip',
          text: 'When you add an asset, choose this purchase under Procurement record. The budget, vendor and PO details are filled in for you, and the purchase moves to “Assets Created”.',
        },
        {
          type: 'text',
          text: 'You can also see a partner’s purchases on their profile, and all purchases under Business Partners → All Purchases.',
        },
      ],
      links: [
        { label: 'Procurement', href: '/dashboard/budgets/procurement', tab: 'budgets' },
        { label: 'All Purchases', href: '/dashboard/partners/purchases', tab: 'businessPartners' },
      ],
    },
    {
      id: 'budgets',
      title: 'Budgets',
      summary: 'Set budgets and see how much has been spent against them.',
      keywords: ['budget', 'spend', 'allocation', 'utilization', 'financial year', 'capex', 'opex'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Budgets & Procurement and open the Budgets tab.',
            'Click + New budget.',
            'Enter the Budget name and the Allocated amount.',
            'Choose the Budget type, Financial year, dates, owner and status.',
            'Fill in any dimensions, such as Department or Location.',
            'Click Create budget.',
          ],
        },
        {
          type: 'list',
          items: [
            'Click a budget to see its planned, committed and actual spend, and what is left.',
            'The usage bar turns amber near the limit and red when the budget is used up.',
            'Use the History tab to see every change made to budgets and purchases.',
            'The Analytics tab shows charts. Pick a ready-made layout under Dashboard templates.',
          ],
        },
        {
          type: 'note',
          text: 'Budgets & Procurement is part of the Pro and Premium plans.',
        },
      ],
      links: [
        { label: 'Budgets', href: '/dashboard/budgets', tab: 'budgets' },
        { label: 'Budget analytics', href: '/dashboard/budgets/analytics', tab: 'budgets' },
      ],
    },
    {
      id: 'partner-dashboard',
      title: 'Partner dashboard and activity',
      summary: 'Key numbers about your partners, and a log of every change.',
      keywords: ['dashboard', 'activity', 'widgets', 'top partners'],
      blocks: [
        {
          type: 'list',
          items: [
            'The Dashboard tab shows totals such as Active Partners, Pending Payments, Purchase Value, Contracts Expiring and Assets Linked.',
            'Use Page filters to narrow every widget by status, type, category or tag.',
            'If you can edit partners, click Configure to add, remove or move widgets, or New to create your own dashboard.',
            'The Activity tab lists the latest changes across all partners and who made them.',
          ],
        },
      ],
      links: [
        { label: 'Partner dashboard', href: '/dashboard/partners', tab: 'businessPartners' },
        { label: 'Activity', href: '/dashboard/partners/activity', tab: 'businessPartners' },
      ],
    },
    {
      id: 'partner-settings',
      title: 'Partner settings',
      summary: 'Choose partner types, categories, statuses, relationships and custom fields.',
      keywords: ['settings', 'types', 'categories', 'statuses', 'custom fields', 'relationship types'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Business Partners and open Settings.',
            'Add, rename or remove Partner types, Categories, Statuses, Address types and Asset relationship types.',
            'Under Profile sections, choose which sections appear on partner profiles.',
            'Add Custom fields if you need extra details.',
            'Click Save settings. Nothing changes until you save.',
          ],
        },
      ],
      links: [{ label: 'Partner settings', href: '/dashboard/partners/settings', tab: 'businessPartners' }],
    },
  ],
};

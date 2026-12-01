import type { HelpSection } from '../types';

export const dashboardReports: HelpSection = {
  id: 'dashboard-reports',
  title: 'Dashboard & reports',
  description: 'Understand your home dashboard, build and download reports, and use the analytics pages.',
  icon: '📊',
  routes: ['/dashboard', '/dashboard/reports', '/dashboard/kpis', '/dashboard/depreciation', '/dashboard/insights'],
  topics: [
    {
      id: 'home-dashboard',
      title: 'Your home dashboard',
      summary: 'What each card on the dashboard means.',
      keywords: ['dashboard', 'home', 'cards', 'widgets', 'overview', 'numbers'],
      blocks: [
        {
          type: 'list',
          title: 'The main cards',
          items: [
            'Total Assets — how many assets you can see.',
            'Active Assets — assets that are currently in active use.',
            'Under Maintenance — assets being repaired or needing repair.',
            'Warranty Expiring — assets whose warranty ends soon.',
            'Attention Required — overdue maintenance, warranties expiring soon and unassigned assets. Click an item to see them.',
            'Recent Activity — what happened in the last 30 days.',
            'Assets by Group, Status and Location — charts showing how your assets are spread out.',
            'Warranty Overview — how many warranties are active, expiring or expired.',
            'Financial Snapshot — purchase value, book value and depreciation (Pro and Premium plans).',
            'Latest Assets — the newest assets added.',
            'System Status — your plan, and how many assets and users you are using.',
          ],
        },
        {
          type: 'tip',
          text: 'Use Page filters at the top and click Apply to narrow every card at once, for example to one department or location.',
        },
      ],
      links: [{ label: 'Go to Dashboard', href: '/dashboard', tab: 'dashboard' }],
    },
    {
      id: 'customise-dashboard',
      title: 'Customise your dashboard',
      summary: 'Add, move, resize and hide widgets, or start from a template.',
      keywords: ['customise', 'customize', 'configure widgets', 'add widget', 'template', 'shared dashboard'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'On the Dashboard, click Configure widgets.',
            'Drag a widget by ⠿ to move it. Drag its corner to resize it.',
            'Use Edit to change a widget, Hide to hide it, or × to remove it.',
            'Click + Add widget to add your own chart, number or list.',
            'Click Done configuring. Changes save automatically.',
          ],
        },
        {
          type: 'list',
          items: [
            'Click + New dashboard to create another dashboard.',
            'Pick a template, such as Executive, Operations, Finance, Maintenance or IT, to get a ready-made dashboard.',
            'Choose Shared (organization) to let everyone in your organisation see a dashboard.',
            'Use the auto-refresh menu to update the numbers every few minutes.',
          ],
        },
      ],
      links: [{ label: 'Go to Dashboard', href: '/dashboard', tab: 'dashboard' }],
    },
    {
      id: 'report-studio',
      title: 'Report Studio overview',
      summary: 'Where you run, build, save and download reports.',
      keywords: ['reports', 'report studio', 'tabs'],
      blocks: [
        {
          type: 'list',
          title: 'Tabs in Report Studio',
          items: [
            'Dashboard — recent, favourite and most-used reports.',
            'Quick Reports — ready-made reports you can run in one click.',
            'Builder — build your own report step by step.',
            'Drafts — reports you started but have not saved. They save automatically.',
            'Saved — your saved reports. Click ★ to mark favourites.',
            'Scheduled — reports set to repeat daily, weekly or monthly.',
            'Templates — reports shared with your whole organisation.',
            'Export History — files downloaded recently, which you can download again.',
            'Settings — default layout, company name and logo for PDFs.',
          ],
        },
      ],
      links: [{ label: 'Open Report Studio', href: '/dashboard/reports', tab: 'reports' }],
    },
    {
      id: 'quick-reports',
      title: 'Run a quick report',
      summary: 'Get a ready-made report in one click.',
      keywords: ['quick report', 'asset register', 'warranty report', 'run report'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Report Studio and open Quick Reports.',
            'Pick a category, such as Assets, Maintenance, Audit, Finance, Users or Business Partners.',
            'Click Run on a report, for example Asset Register or Warranty Report.',
            'Check the preview. Use Filters if you want to narrow it down.',
            'Click Export CSV, Export JSON or Export PDF to download it.',
          ],
        },
        {
          type: 'tip',
          text: 'Click Customize (or Open in builder) to change a quick report and save your own version.',
        },
      ],
      links: [{ label: 'Quick Reports', href: '/dashboard/reports/quick', tab: 'reports' }],
    },
    {
      id: 'build-a-report',
      title: 'Build your own report',
      summary: 'Choose your data, columns, filters and chart in nine simple steps.',
      keywords: ['builder', 'custom report', 'build report', 'fields', 'filters', 'group', 'chart'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Report Studio and open Builder. Give the report a name.',
            'Sources — choose what the report is about, such as Assets, Issues or Business Partners.',
            'Fields — click the columns you want. Use ↑ and ↓ to reorder them.',
            'Filters — click + Add filter to only include certain rows.',
            'Grouping — group rows, for example by department.',
            'Sorting — choose the order of rows.',
            'Calculations — add totals, averages, counts and more.',
            'Visualization — choose a table or a chart.',
            'Formatting — add a header, footer or watermark, and pick page size.',
            'Export — click Preview, then download the report.',
          ],
        },
        {
          type: 'tip',
          text: 'Your work saves as a draft while you build. Click Save when you are happy with it.',
        },
      ],
      links: [{ label: 'Open the Builder', href: '/dashboard/reports/builder', tab: 'reports' }],
    },
    {
      id: 'download-reports',
      title: 'Download and export reports',
      summary: 'Which file types you can download, and where to find past downloads.',
      keywords: ['export', 'download', 'csv', 'pdf', 'json', 'print', 'excel', 'history'],
      blocks: [
        {
          type: 'list',
          items: [
            'PDF — includes your charts, header, footer, watermark and logo.',
            'CSV — a table you can open in Excel or Google Sheets.',
            'JSON — raw data, mainly for technical use.',
            'Print — opens the PDF ready to print.',
            'Each download can include up to 5,000 rows.',
          ],
        },
        {
          type: 'note',
          text: 'The XLSX and DOCX buttons currently download the table as a CSV file. Use PDF if you need charts.',
        },
        {
          type: 'tip',
          text: 'Open Export History to download any recent file again. The 15 most recent downloads are kept.',
        },
      ],
      links: [{ label: 'Export History', href: '/dashboard/reports/history', tab: 'reports' }],
    },
    {
      id: 'saved-and-scheduled',
      title: 'Saved reports, templates and schedules',
      summary: 'Reuse reports without building them again.',
      keywords: ['saved', 'favourite', 'favorite', 'template', 'schedule', 'scheduled', 'duplicate'],
      blocks: [
        {
          type: 'list',
          items: [
            'Saved — open a saved report to run or edit it. Use Duplicate to make a copy.',
            'Templates — reports saved with Save template are shared with everyone who can use Report Studio.',
            'Drafts — click Continue to carry on with a report you did not finish.',
          ],
        },
        {
          type: 'steps',
          title: 'Add a schedule',
          steps: [
            'Save the report first.',
            'Open the Scheduled tab.',
            'Choose the report and how often: Daily, Weekly or Monthly.',
            'Click Add schedule. You can Disable, Enable or Delete it later.',
          ],
        },
        {
          type: 'note',
          text: 'Schedules are saved in resolve but are not emailed to anyone. Download the report from Saved when you need it.',
        },
      ],
      links: [
        { label: 'Saved reports', href: '/dashboard/reports/saved', tab: 'reports' },
        { label: 'Scheduled', href: '/dashboard/reports/scheduled', tab: 'reports' },
      ],
    },
    {
      id: 'report-settings',
      title: 'Report branding and defaults',
      summary: 'Add your company name and logo to PDF reports.',
      keywords: ['logo', 'branding', 'company name', 'header', 'footer', 'watermark', 'filename'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Report Studio and open Settings.',
            'Set the default header, footer, watermark, orientation and paper size.',
            'Under Branding, enter your Company name and upload a PNG or JPEG logo (up to 500 KB).',
            'Click Save settings.',
          ],
        },
      ],
      links: [{ label: 'Report settings', href: '/dashboard/reports/settings', tab: 'reports' }],
    },
    {
      id: 'kpis',
      title: 'KPIs & Metrics',
      summary: 'A dashboard of key numbers and charts that you can customise.',
      keywords: ['kpi', 'kpis', 'metrics', 'utilization', 'purchase value'],
      blocks: [
        {
          type: 'text',
          text: 'KPIs & Metrics shows numbers such as total assets, utilisation and purchase value, along with charts and lists such as latest issues and upcoming maintenance.',
        },
        {
          type: 'list',
          items: [
            'Use the page filters to narrow all widgets. Click More filters for extra options.',
            'Click Configure widgets to add, edit or move widgets, just like the home dashboard.',
            'Pick a template such as Executive, IT Manager, Facilities or Finance.',
          ],
        },
        { type: 'note', text: 'KPIs & Metrics is part of the Pro and Premium plans.' },
      ],
      links: [{ label: 'Go to KPIs & Metrics', href: '/dashboard/kpis', tab: 'kpis' }],
    },
    {
      id: 'depreciation',
      title: 'Depreciation',
      summary: 'See how the value of your assets goes down over time.',
      keywords: ['depreciation', 'book value', 'slm', 'wdv', 'policy', 'value'],
      blocks: [
        {
          type: 'text',
          text: 'Depreciation works out the current value (book value) of each asset using a policy. A policy can use Straight Line (SLM) or Written Down Value (WDV).',
        },
        {
          type: 'list',
          items: [
            'Dashboard & metrics — charts and a table of every asset’s cost, book value and how much it has depreciated.',
            'Policies & settings — create policies and choose which asset groups or categories use them.',
            'A category policy is used first, then an asset group policy, then the organisation default.',
            'You can set a manual rate for one asset with Manual rate override. A reason is required.',
          ],
        },
        { type: 'note', text: 'Depreciation is part of the Pro and Premium plans.' },
      ],
      links: [{ label: 'Go to Depreciation', href: '/dashboard/depreciation', tab: 'depreciation' }],
    },
    {
      id: 'insights',
      title: 'Insights',
      summary: 'Simple alerts that tell you when something needs attention.',
      keywords: ['insights', 'alerts', 'rules', 'thresholds', 'warnings'],
      blocks: [
        {
          type: 'text',
          text: 'Insights watch your data and raise an alert when a rule matches, such as “Warranty Expiring” or “Budget Exceeded”. Click View on an alert to see the matching items.',
        },
        {
          type: 'steps',
          title: 'Turn insights on or off',
          steps: [
            'Go to Insights and open Configure.',
            'Tick or untick a rule to turn it on or off.',
            'Click + Add insight to create your own rule from a template or a simple check.',
            'Open Defaults & thresholds to change limits, such as how many days before a warranty ends you want to be warned.',
          ],
        },
        { type: 'note', text: 'Insights is part of the Pro and Premium plans.' },
      ],
      links: [{ label: 'Go to Insights', href: '/dashboard/insights', tab: 'insights' }],
    },
  ],
};

import type { HelpSection } from '../types';

export const assetManagement: HelpSection = {
  id: 'assets',
  title: 'Asset management',
  description: 'Add, import, find and look after your assets, locations, QR codes and maintenance.',
  icon: '📦',
  routes: ['/dashboard/assets', '/dashboard/locations', '/dashboard/maintenance'],
  topics: [
    {
      id: 'what-are-assets',
      title: 'What is an asset?',
      summary: 'Anything your organisation owns and wants to keep track of.',
      keywords: ['asset', 'item', 'equipment', 'inventory'],
      blocks: [
        {
          type: 'text',
          text: 'An asset is a single item you own, such as one laptop or one vehicle. Each asset has its own page with its details, location, assigned person, purchase and warranty dates, notes and a timeline of every change.',
        },
        {
          type: 'list',
          title: 'Every asset has',
          items: [
            'An Asset ID that identifies it.',
            'A template (category), such as Laptop or Printer, that decides which details are recorded.',
            'A status, such as Available, In use, Under maintenance or Retired.',
            'A QR code that opens a public page about the asset when scanned.',
          ],
        },
      ],
      links: [{ label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' }],
    },
    {
      id: 'templates-and-groups',
      title: 'Asset templates, categories and groups',
      summary: 'Templates decide which details you record. Groups organise your templates.',
      keywords: ['template', 'category', 'categories', 'group', 'custom field', 'fields', 'status'],
      blocks: [
        {
          type: 'text',
          text: 'A template is a form for one type of asset. For example, the Laptop template can ask for a serial number and RAM, while the Vehicle template asks for a registration number. The template name becomes the asset’s category.',
        },
        {
          type: 'text',
          text: 'resolve starts you off with templates such as Laptop, Desktop, Printer, Projector, Router, Vehicle, Furniture and Air Conditioner, and groups called IT, Infra and Consumables.',
        },
        {
          type: 'steps',
          title: 'Create or edit a template',
          steps: [
            'Go to Assets and click Asset templates.',
            'Click + New template, or click Edit on an existing template.',
            'Enter a Template name, such as “Tablet”.',
            'Click + Add field under Additional details to add your own fields. Choose a type: Text, Number, Date, Dropdown, Long text, Checkbox or Radio button.',
            'Tick Required for fields that must be filled in.',
            'Use On QR to choose what people see when they scan the QR code, and On report to choose what reporters see on the report form.',
            'Add any Custom statuses and Tag suggestions you need.',
            'Click Save template.',
          ],
        },
        {
          type: 'steps',
          title: 'Put a template into a group',
          steps: [
            'On the Asset templates page, find the template in Available templates.',
            'Drag it into a group column, such as IT. The change saves by itself.',
            'To make a new group, type a name in “New group name” and click + Add group.',
          ],
        },
        {
          type: 'note',
          text: 'Only templates that are inside a group can be chosen when adding an asset. If a template is missing from the Add asset form, drag it into a group first.',
        },
        {
          type: 'tip',
          text: 'Deleting a template does not delete the assets that already use it.',
        },
      ],
      links: [{ label: 'Open Asset templates', href: '/dashboard/assets/templates', tab: 'assets' }],
    },
    {
      id: 'add-an-asset',
      title: 'Add an asset',
      summary: 'Create one asset, or several identical ones at once.',
      keywords: ['create', 'new asset', 'add', 'quantity', 'bulk'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Assets and click + Add asset.',
            'Choose an Asset group, then a Template / category. The Asset ID is filled in for you.',
            'Choose the Initial condition and the Quantity. Use a quantity above 1 to create several identical assets with consecutive IDs.',
            'Fill in the details. Fields marked * are required.',
            'Under Assignment & location, pick who uses it, the Location and the Department.',
            'Under Purchase & warranty, add dates, cost and the Partner who supplied it.',
            'Optionally link a Budget and Procurement record under Budget & procurement traceability.',
            'Click Add asset (or Create N assets when the quantity is more than 1).',
          ],
        },
        {
          type: 'tip',
          text: 'When you create several assets at once, the serial number is only saved on the first one, because serial numbers are unique.',
        },
        {
          type: 'note',
          text: 'Your plan decides how many assets you can have: Free 50, Pro 200, Premium 1000.',
        },
      ],
      links: [{ label: 'Add an asset', href: '/dashboard/assets/new', tab: 'assets' }],
    },
    {
      id: 'import-assets',
      title: 'Import assets from Excel or CSV',
      summary: 'Bring in many assets at once from a spreadsheet, in seven guided steps.',
      keywords: ['import', 'excel', 'csv', 'xlsx', 'spreadsheet', 'upload', 'bulk'],
      blocks: [
        {
          type: 'text',
          text: 'You can upload a .csv, .xlsx or .xls file up to 12 MB and 20,000 rows. Your columns do not need to match resolve exactly — you will match them up in the wizard.',
        },
        {
          type: 'steps',
          steps: [
            'Go to Assets and click Import assets.',
            'Optional: click Download Resolve template to get a ready-made file with the right columns.',
            'Upload — choose your file.',
            'Configure — check the preview, pick the worksheet if there is more than one, and choose what to do when an Asset ID already exists.',
            'Map — tell resolve which of your columns goes into which field.',
            'Values — match values such as categories, statuses, locations and partners.',
            'Validate — see how many rows are valid, have warnings or have errors.',
            'Preview — check the rows, then click Confirm & import.',
            'Import — see how many assets were created, updated, skipped or failed.',
          ],
        },
        {
          type: 'list',
          title: 'If an Asset ID already exists, you can',
          items: [
            'Skip the row (the safe default).',
            'Update the existing asset.',
            'Fail the row so nothing is overwritten.',
            'Stop the import at the first duplicate.',
          ],
        },
        {
          type: 'tip',
          text: 'Only Asset Name is required in your file. If a row has no Asset ID, resolve creates one like IMP-0001.',
        },
        {
          type: 'tip',
          text: 'If some rows fail, click Download error report to get a file listing each problem.',
        },
        {
          type: 'note',
          text: 'Your progress is saved while you work. If you leave the page before importing, you can pick up where you left off.',
        },
      ],
      links: [{ label: 'Open the import wizard', href: '/dashboard/assets/import', tab: 'assets' }],
    },
    {
      id: 'column-mapping',
      title: 'Matching your columns and values',
      summary: 'How the Map and Values steps of the import work.',
      keywords: ['mapping', 'map columns', 'column mapping', 'saved mapping', 'values', 'custom field', 'date format'],
      blocks: [
        {
          type: 'steps',
          title: 'Map your columns',
          steps: [
            'Each column from your file is shown with a few sample values.',
            'resolve suggests a match where it can. Suggestions say “Suggested — please confirm”.',
            'Pick a field from the dropdown, or drag the column onto a field.',
            'Choose Ignore column for columns you do not need.',
            'Choose Create custom field to keep a column that has no matching field. A new field is added to your templates.',
            'Type a name under “Save this mapping as” and click Save mapping to reuse it next time.',
          ],
        },
        {
          type: 'steps',
          title: 'Match your values',
          steps: [
            'For categories, choose an existing template or create a new one.',
            'For statuses and condition, pick the matching resolve value.',
            'For locations, departments, groups and partners, choose what happens when no match is found: create it, require a match, leave it blank, or skip the row.',
            'Choose your date format: DD/MM/YYYY or MM/DD/YYYY. Currency symbols and commas in costs are removed automatically.',
          ],
        },
        {
          type: 'tip',
          text: 'When you upload a file with the same columns again, resolve offers Apply saved mapping so you do not have to map again.',
        },
      ],
      links: [{ label: 'Open the import wizard', href: '/dashboard/assets/import', tab: 'assets' }],
    },
    {
      id: 'asset-ids',
      title: 'How Asset IDs work',
      summary: 'Asset IDs are created for you and cannot be typed by hand.',
      keywords: ['asset id', 'id', 'numbering', 'code', 'IMP'],
      blocks: [
        {
          type: 'list',
          items: [
            'When you add an asset, the ID is built from your organisation name, the category and a number. For example ACM-LAP-001 for the first laptop at “Acme”.',
            'The number goes up by one each time, so the next laptop is ACM-LAP-002.',
            'When you import a file, the Asset ID from your file is used. If a row has none, resolve uses IMP-0001, IMP-0002 and so on.',
            'Asset IDs cannot be changed after the asset is created.',
          ],
        },
      ],
    },
    {
      id: 'find-assets',
      title: 'Search, filter and organise the asset list',
      summary: 'Find any asset fast, choose your columns and save your favourite views.',
      keywords: ['search', 'filter', 'sort', 'columns', 'views', 'saved view', 'find'],
      blocks: [
        {
          type: 'list',
          items: [
            'Type in the search box to search by ID, name, serial number, tags, assigned person and more.',
            'Click Filters to open the filters for Asset group, Status, Category, Department and Location.',
            'Click More filters to build detailed rules, such as “Warranty Expiry before 31 March”.',
            'Use the sort menu to order by date added, cost, name, warranty expiry and more.',
            'Click Columns to show, hide and drag columns into the order you like.',
            'Click Views, type a name and click Save current to save your filters and columns. Click the view name to use it again.',
            'Click Clear all to reset everything.',
          ],
        },
        {
          type: 'tip',
          text: 'Your columns, filters and views are saved to your account, so they are there next time you sign in.',
        },
      ],
      links: [{ label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' }],
    },
    {
      id: 'view-asset-details',
      title: 'View an asset’s details and history',
      summary: 'Everything about one asset on a single page.',
      keywords: ['details', 'timeline', 'history', 'notes', 'asset page', 'warranty'],
      blocks: [
        {
          type: 'text',
          text: 'Click an Asset ID or View in the asset list to open its page.',
        },
        {
          type: 'list',
          title: 'What you will find',
          items: [
            'Basic information, assignment and location, purchase and warranty details.',
            'Warranty dates are shown in red when expired and amber when expiring within 30 days.',
            'Partner relationships — which companies sold, maintain or installed the asset.',
            'Notes — short comments anyone with edit access can add.',
            'Timeline — every change, who made it and the reason given.',
            'Maintenance history and the issues reported for this asset.',
            'The QR code, which you can click to download.',
          ],
        },
      ],
      links: [{ label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' }],
    },
    {
      id: 'edit-an-asset',
      title: 'Edit or delete an asset',
      summary: 'Update details, link partners and explain why you made the change.',
      keywords: ['edit', 'update', 'change reason', 'delete', 'reassign', 'partner relationships'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the asset and click Edit.',
            'Change the details you need. The Asset ID and template cannot be changed.',
            'Under Partner relationships, click Add partner to link a company and choose the relationship, such as Purchased From or Maintained By.',
            'Click Save changes.',
            'A box asks for a reason. Type why you made the change and click Save with reason.',
          ],
        },
        {
          type: 'tip',
          text: 'The reason is saved on the asset’s timeline and in the audit log, so others can understand what happened later.',
        },
        {
          type: 'steps',
          title: 'Delete an asset',
          steps: ['Open the asset.', 'Click Delete and confirm. This cannot be undone.'],
        },
      ],
      links: [{ label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' }],
    },
    {
      id: 'qr-codes',
      title: 'QR codes',
      summary: 'Every asset gets a QR code. Download one, or print them all as a PDF.',
      keywords: ['qr', 'qr code', 'scan', 'label', 'sticker', 'print', 'pdf', 'download'],
      blocks: [
        {
          type: 'text',
          text: 'resolve creates a QR code for every asset automatically. You do not need to do anything to generate it.',
        },
        {
          type: 'steps',
          title: 'Download one QR code',
          steps: ['Open the asset.', 'Click the QR code image. It downloads as a picture file.'],
        },
        {
          type: 'steps',
          title: 'Download many QR codes as a PDF',
          steps: [
            'Go to Assets.',
            'Click Download, then QR codes (PDF).',
            'Choose All assets, or Current view to only include the assets matching your filters.',
            'Print the PDF and stick each code on its asset.',
          ],
        },
        {
          type: 'list',
          title: 'What happens when someone scans it',
          items: [
            'The scan opens a public page about the asset. No login is needed.',
            'It shows the asset name, ID, category and status.',
            'It only shows the details your template allows, using the On QR settings.',
            'It can also show photos, documents, maintenance history and previous issues, if switched on under QR page extras in the template.',
            'It shows any open tickets, and buttons to Report an issue and Track my report.',
          ],
        },
        {
          type: 'tip',
          text: 'To change what one asset shows, open the asset, click Edit and use QR & report fields. Click Reset to template to undo.',
        },
      ],
      links: [
        { label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' },
        { label: 'Asset templates', href: '/dashboard/assets/templates', tab: 'assets' },
      ],
    },
    {
      id: 'locations',
      title: 'Locations and departments',
      summary: 'Build your sites, buildings, floors and rooms, and link departments to them.',
      keywords: ['location', 'building', 'floor', 'room', 'site', 'department', 'hierarchy', 'tree'],
      blocks: [
        {
          type: 'text',
          text: 'Locations are arranged like a family tree. For example: Campus → Building → Floor → Room. Each location shows how many assets and issues it has, including everything below it.',
        },
        {
          type: 'steps',
          title: 'Add a location',
          steps: [
            'Go to Locations.',
            'Click + Add top-level for a new main site, or hover over a location and click + to add a location inside it.',
            'Enter the Location name, pick a Location type and, if you like, a Department.',
            'Click Save.',
          ],
        },
        {
          type: 'list',
          title: 'Faster ways to build your tree',
          items: [
            'Smart templates — start from a ready-made layout for a College, Office, Warehouse or Hospital.',
            'Generate multiple — select a location, then create many at once, such as “Floor 1” to “Floor 10”.',
            'Drag and drop a location onto another one to move it.',
            'Use the ⋮ menu to edit, duplicate or delete a branch.',
          ],
        },
        {
          type: 'steps',
          title: 'Add a department',
          steps: [
            'On the Locations page, find the Departments panel.',
            'Type a name in “New department name” and click Add.',
            'Link it to a location when you add or edit that location.',
          ],
        },
        {
          type: 'tip',
          text: 'Click Export PDF to download your full location tree.',
        },
      ],
      links: [{ label: 'Go to Locations', href: '/dashboard/locations', tab: 'locations' }],
    },
    {
      id: 'maintenance',
      title: 'Maintenance',
      summary: 'See which assets are being repaired, and mark them complete.',
      keywords: ['maintenance', 'repair', 'service', 'overdue', 'mark complete'],
      blocks: [
        {
          type: 'text',
          text: 'The Maintenance page lists every asset that is currently under maintenance. An item is marked Overdue if it has been under maintenance for more than 2 days.',
        },
        {
          type: 'steps',
          title: 'Send an asset for maintenance',
          steps: [
            'Open the asset and click Edit.',
            'Set the Status to Under maintenance.',
            'Click Save changes and enter the reason, such as “Screen replacement”.',
          ],
        },
        {
          type: 'steps',
          title: 'Finish maintenance',
          steps: [
            'Go to Maintenance.',
            'Find the asset and click Mark complete.',
            'Enter what was done and click Complete with reason. The asset becomes Available again.',
          ],
        },
        {
          type: 'tip',
          text: 'Use the Overdue filter to see only the items taking longer than expected.',
        },
      ],
      links: [{ label: 'Go to Maintenance', href: '/dashboard/maintenance', tab: 'maintenance' }],
    },
    {
      id: 'export-assets',
      title: 'Download your asset list',
      summary: 'Export assets to a CSV file you can open in Excel.',
      keywords: ['export', 'download', 'csv', 'excel'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Go to Assets.',
            'Click Download, then Asset list (CSV).',
            'Choose All assets, or Current view to export only what matches your search and filters, with your chosen columns.',
          ],
        },
      ],
      links: [{ label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' }],
    },
  ],
};

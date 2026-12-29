export type IndustrySlug =
  | 'asset-management-for-schools-and-colleges'
  | 'asset-management-for-hospitals-and-clinics'
  | 'asset-management-for-construction'
  | 'asset-management-for-manufacturing'
  | 'asset-management-for-it-teams'
  | 'asset-management-for-retail-stores'
  | 'asset-management-for-offices'
  | 'asset-management-for-coworking-spaces';

export type IndustryPage = {
  slug: IndustrySlug;
  name: string;
  /** Short card line on the homepage. */
  teaser: string;
  /** Browser / SEO title segment. */
  title: string;
  description: string;
  headline: string;
  intro: string;
  pains: string[];
  howHelps: { title: string; text: string }[];
  exampleAssets: string[];
};

/**
 * Marketing copy only — keep aligned with shipped product capabilities
 * (assets, QR, locations, issues, maintenance, Report Studio, roles, import;
 * Business Partners on Pro+).
 */
export const INDUSTRIES: Record<IndustrySlug, IndustryPage> = {
  'asset-management-for-schools-and-colleges': {
    slug: 'asset-management-for-schools-and-colleges',
    name: 'Education',
    teaser: 'Keep projectors, lab kits and shared campus gear accounted for across every building.',
    title: 'Asset management for schools and colleges',
    description:
      'Track projectors, lab gear and campus assets with QR codes. Let staff report problems without chasing forms. Built for schools, colleges and universities.',
    headline: 'Keep campus equipment visible and fixable',
    intro:
      'Schools and colleges own a lot of shared gear across buildings and departments. resolve helps you know what you have, where it is, and what needs attention — without another spreadsheet.',
    pains: [
      'Projectors, laptops and lab kits spread across rooms with no single list',
      'Fault reports stuck in WhatsApp groups or verbal handovers',
      'Hard to see what belongs to which department or building',
    ],
    howHelps: [
      {
        title: 'One inventory for campus assets',
        text: 'Record projectors, computers, lab equipment and furniture with locations and history.',
      },
      {
        title: 'QR on the asset',
        text: 'Staff scan a code to see details they’re allowed to see, then report a problem on the spot.',
      },
      {
        title: 'Issues with clear ownership',
        text: 'Reports become tickets with assignment, priorities and deadlines so fixes don’t get lost.',
      },
      {
        title: 'Reports when you need them',
        text: 'Build and export lists of assets, open issues or maintenance from Report Studio.',
      },
    ],
    exampleAssets: ['Projectors', 'Laptops', 'Lab equipment', 'Classroom furniture', 'AV systems'],
  },
  'asset-management-for-hospitals-and-clinics': {
    slug: 'asset-management-for-hospitals-and-clinics',
    name: 'Healthcare',
    teaser: 'Know which ward has what equipment and log breakdowns the moment they happen.',
    title: 'Asset management for hospitals and clinics',
    description:
      'Track medical and facility assets by location, report problems with QR codes, and keep maintenance and tickets in one place for clinics and hospitals.',
    headline: 'Know where critical equipment is — and when it fails',
    intro:
      'Clinics and hospitals move beds, monitors and support equipment constantly. resolve gives you a shared record of assets, locations and issues so teams aren’t guessing.',
    pains: [
      'Equipment moves between wards and no one updates a central list',
      'Breakdowns reported by phone or paper, then hard to follow up',
      'Maintenance history scattered across folders and vendors',
    ],
    howHelps: [
      {
        title: 'Asset records by location',
        text: 'Track devices and facility assets with locations, assignments and a clear history.',
      },
      {
        title: 'QR scan to report',
        text: 'Ward or facility staff scan the asset, confirm what they see, and raise an issue without a login-heavy process.',
      },
      {
        title: 'Tickets through to close',
        text: 'Assign handlers, set priority, comment and resolve — with a trail of what happened.',
      },
      {
        title: 'Partners when you need them',
        text: 'On Pro, keep vendors and service partners linked to the assets they support.',
      },
    ],
    exampleAssets: ['Patient monitors', 'Beds', 'Infusion pumps', 'Wheelchairs', 'Facility equipment'],
  },
  'asset-management-for-construction': {
    slug: 'asset-management-for-construction',
    name: 'Construction',
    teaser: 'Stop losing sight of tools, generators and vehicles as they move between sites.',
    title: 'Asset management for construction companies',
    description:
      'Track tools, vehicles and site equipment across locations. Report damage or faults with QR codes and keep issues and maintenance in one system.',
    headline: 'Site gear that doesn’t disappear into the noise',
    intro:
      'Construction teams move tools and equipment between sites every week. resolve keeps inventory, locations and problem reports in one place your office and field teams can share.',
    pains: [
      'Tools and vehicles tracked in notebooks or chat threads',
      'Damage or downtime reported late — or not at all',
      'No clear view of what sits on which site',
    ],
    howHelps: [
      {
        title: 'Inventory across sites',
        text: 'Register equipment and vehicles with locations so you know what each site holds.',
      },
      {
        title: 'QR in the field',
        text: 'Scan an asset on site to open its record and report damage, loss of use or repair needs.',
      },
      {
        title: 'Issues and maintenance',
        text: 'Turn reports into assigned tickets and keep maintenance notes with the asset.',
      },
      {
        title: 'Import what you already have',
        text: 'Bring existing Excel lists into resolve instead of retyping the whole fleet.',
      },
    ],
    exampleAssets: ['Power tools', 'Vehicles', 'Generators', 'Scaffolding', 'Safety equipment'],
  },
  'asset-management-for-manufacturing': {
    slug: 'asset-management-for-manufacturing',
    name: 'Manufacturing',
    teaser: 'From floor faults to maintenance history - keep plant machines visible and running.',
    title: 'Asset management for manufacturing plants',
    description:
      'Track plant equipment and tools, report faults with QR codes, and manage issues and maintenance in one system built for factories and workshops.',
    headline: 'Plant assets with a clear line from fault to fix',
    intro:
      'Manufacturing floors depend on machines and tools staying available. resolve helps you maintain an inventory, capture faults quickly and follow work through to resolution.',
    pains: [
      'Machine lists outdated the moment something moves',
      'Faults raised verbally — hard to prioritise and prove',
      'Maintenance and repair history hard to pull when you need it',
    ],
    howHelps: [
      {
        title: 'Equipment register',
        text: 'Keep machines and tools in one inventory with locations, custom fields and history.',
      },
      {
        title: 'QR at the machine',
        text: 'Operators or technicians scan to view allowed details and report a fault immediately.',
      },
      {
        title: 'Workflow for fixes',
        text: 'Assign issues, track status and keep comments and resolution notes on the ticket.',
      },
      {
        title: 'Reports for the floor and the office',
        text: 'Export asset and issue reports from Report Studio when audits or reviews come up.',
      },
    ],
    exampleAssets: ['CNC machines', 'Conveyors', 'Hand tools', 'Compressors', 'Test equipment'],
  },
  'asset-management-for-it-teams': {
    slug: 'asset-management-for-it-teams',
    name: 'IT',
    teaser: 'Track who has every laptop and router, with QR issue reporting built right in.',
    title: 'Asset management for IT teams',
    description:
      'Track laptops, network equipment and peripherals with QR codes. Let users report problems quickly and keep assignments, issues and maintenance in one place.',
    headline: 'IT assets that stay assigned, visible and fixable',
    intro:
      'IT teams hand out laptops and gear across the organization every week. resolve keeps inventory, locations, assignments and fault reports together so support isn’t chasing spreadsheets.',
    pains: [
      'Devices issued without a clear record of who has what',
      'Support requests arrive in chat with no link to the asset',
      'Hard to see open issues or history when something fails again',
    ],
    howHelps: [
      {
        title: 'Device inventory',
        text: 'Record laptops, monitors, network gear and accessories with locations and history.',
      },
      {
        title: 'QR on the device',
        text: 'Users scan to see allowed details and report a problem without a separate form hunt.',
      },
      {
        title: 'Tickets for IT work',
        text: 'Turn reports into assigned issues with priority, comments and resolution notes.',
      },
      {
        title: 'Reports for audits',
        text: 'Export asset and issue lists from Report Studio when leadership or audits ask.',
      },
    ],
    exampleAssets: ['Laptops', 'Monitors', 'Routers', 'Access points', 'Peripherals'],
  },
  'asset-management-for-retail-stores': {
    slug: 'asset-management-for-retail-stores',
    name: 'Retail',
    teaser: 'Spot broken POS terminals and store fixtures early across all your outlets.',
    title: 'Asset management for retail stores',
    description:
      'Track store fixtures, POS systems and equipment across locations. Report faults with QR codes and keep issues and maintenance in one system for retail teams.',
    headline: 'Store equipment that doesn’t get lost between locations',
    intro:
      'Retail teams run fixtures, POS and back-of-house gear across many stores. resolve helps you keep a shared inventory, capture problems on the floor and follow fixes through.',
    pains: [
      'Store assets tracked store-by-store in separate sheets',
      'Broken POS or fixtures reported late to head office',
      'No shared view of what each location actually has',
    ],
    howHelps: [
      {
        title: 'Inventory by store',
        text: 'Register fixtures, POS and equipment with locations so each store’s list stays clear.',
      },
      {
        title: 'QR on the floor',
        text: 'Staff scan an asset to view allowed details and report a fault while they’re at it.',
      },
      {
        title: 'Issues across locations',
        text: 'Assign tickets, track status and keep a trail of comments and resolutions.',
      },
      {
        title: 'Partners for service',
        text: 'On Pro, link vendors and service partners to the assets they support.',
      },
    ],
    exampleAssets: ['POS terminals', 'Display fixtures', 'Scanners', 'Refrigeration', 'Back-office PCs'],
  },
  'asset-management-for-offices': {
    slug: 'asset-management-for-offices',
    name: 'Offices',
    teaser: 'Printers, meeting-room screens and workplace gear - organized floor by floor.',
    title: 'Asset management for offices',
    description:
      'Track office furniture, meeting-room AV and equipment with QR codes. Let staff report problems quickly and keep inventory, issues and maintenance in one place.',
    headline: 'Office equipment that stays accounted for',
    intro:
      'Offices fill with desks, displays, printers and meeting-room gear over time. resolve helps facilities and admin teams know what exists, where it sits and what needs fixing.',
    pains: [
      'Furniture and AV added over years with no complete list',
      'Broken printers or room screens reported in chat and forgotten',
      'Hard to know what belongs to which floor or meeting room',
    ],
    howHelps: [
      {
        title: 'Office inventory',
        text: 'Record desks, chairs, displays, printers and AV with locations and history.',
      },
      {
        title: 'QR in the workplace',
        text: 'Staff scan an asset to see allowed details and report a problem on the spot.',
      },
      {
        title: 'Facilities tickets',
        text: 'Turn reports into assigned issues with priority, comments and resolution notes.',
      },
      {
        title: 'Reports for admin',
        text: 'Export asset and issue lists from Report Studio for reviews or budgeting conversations.',
      },
    ],
    exampleAssets: ['Desks', 'Meeting displays', 'Printers', 'Projectors', 'Access control hardware'],
  },
  'asset-management-for-coworking-spaces': {
    slug: 'asset-management-for-coworking-spaces',
    name: 'Coworking',
    teaser: 'Stay ahead of member-facing issues across hot desks, phone booths and shared rooms.',
    title: 'Asset management for coworking spaces',
    description:
      'Track shared desks, meeting rooms and amenity equipment across coworking locations. Report faults with QR codes and keep issues and maintenance in one system.',
    headline: 'Shared-space assets that stay usable for members',
    intro:
      'Coworking spaces run shared desks, rooms and amenity gear used by many people every day. resolve helps operators keep inventory clear and capture problems before they pile up.',
    pains: [
      'Equipment across floors and rooms with no single operational list',
      'Member-reported faults arrive late or without a clear asset link',
      'Hard to see which space has open issues right now',
    ],
    howHelps: [
      {
        title: 'Inventory by space',
        text: 'Register desks, room AV, printers and amenity equipment with locations.',
      },
      {
        title: 'QR for staff and ops',
        text: 'Scan an asset to view allowed details and raise an issue without hunting for a form.',
      },
      {
        title: 'Issues through to fix',
        text: 'Assign tickets, track status and keep comments and resolution history on the record.',
      },
      {
        title: 'Partners for upkeep',
        text: 'On Pro, link vendors and service partners to the assets they maintain.',
      },
    ],
    exampleAssets: ['Hot desks', 'Phone booths', 'Room displays', 'Printers', 'Kitchen equipment'],
  },
};

/** Shown as cards on the homepage. */
export const FEATURED_INDUSTRY_SLUGS: IndustrySlug[] = [
  'asset-management-for-schools-and-colleges',
  'asset-management-for-hospitals-and-clinics',
  'asset-management-for-construction',
  'asset-management-for-manufacturing',
  'asset-management-for-it-teams',
  'asset-management-for-retail-stores',
];

export const INDUSTRY_LIST: IndustryPage[] = Object.values(INDUSTRIES);

export const FEATURED_INDUSTRIES: IndustryPage[] = FEATURED_INDUSTRY_SLUGS.map(
  (slug) => INDUSTRIES[slug]
);

export const INDUSTRY_SLUGS: IndustrySlug[] = INDUSTRY_LIST.map((i) => i.slug);


/** Old short paths → canonical SEO slugs (for redirects). */
export const INDUSTRY_SLUG_ALIASES: Record<string, IndustrySlug> = {
  education: 'asset-management-for-schools-and-colleges',
  healthcare: 'asset-management-for-hospitals-and-clinics',
  construction: 'asset-management-for-construction',
  manufacturing: 'asset-management-for-manufacturing',
  it: 'asset-management-for-it-teams',
  retail: 'asset-management-for-retail-stores',
  offices: 'asset-management-for-offices',
  coworking: 'asset-management-for-coworking-spaces',
  colleges: 'asset-management-for-schools-and-colleges',
  schools: 'asset-management-for-schools-and-colleges',
  hospitals: 'asset-management-for-hospitals-and-clinics',
  clinics: 'asset-management-for-hospitals-and-clinics',
};

export function getIndustry(slug: string): IndustryPage | undefined {
  if (!slug || typeof slug !== 'string') return undefined;
  const raw = slug.toLowerCase().trim();
  const key = (INDUSTRY_SLUG_ALIASES[raw] || raw) as IndustrySlug;
  if (!INDUSTRY_SLUGS.includes(key)) return undefined;
  return INDUSTRIES[key];
}

import type { HelpSection } from '../types';

export const gettingStarted: HelpSection = {
  id: 'getting-started',
  title: 'Getting started',
  description: 'What resolve is, what it helps with, and how to find your way around.',
  icon: '🚀',
  topics: [
    {
      id: 'what-is-resolve',
      title: 'What is resolve?',
      summary: 'One place to track your assets, the companies you buy from, and the problems people report.',
      keywords: ['about', 'overview', 'introduction', 'intro'],
      blocks: [
        {
          type: 'text',
          text: 'resolve helps your organisation keep track of the things it owns. Laptops, printers, vehicles, furniture, air conditioners — anything you want to look after is an “asset”.',
        },
        {
          type: 'text',
          text: 'For each asset you can record where it is, who uses it, who sold it to you, what it cost, and what has happened to it over time. Every asset also gets its own QR code.',
        },
        {
          type: 'list',
          title: 'The main parts of resolve',
          items: [
            'Assets — the list of everything you own, with full details and history.',
            'Business Partners — the vendors, suppliers and service companies you work with.',
            'Issues — problems reported about an asset, and the work to fix them.',
            'Dashboard and Report Studio — numbers, charts and reports about all of the above.',
          ],
        },
      ],
    },
    {
      id: 'problems-it-solves',
      title: 'What problems does resolve solve?',
      summary: 'No more scattered spreadsheets, lost warranty dates or problems reported by word of mouth.',
      keywords: ['why', 'benefits', 'use case'],
      blocks: [
        {
          type: 'list',
          items: [
            'You always know what you own, where it is and who has it.',
            'Warranty, AMC and maintenance dates are in one place, so they are not missed.',
            'Anyone can report a problem with an asset, and it reaches the right person.',
            'You can see which vendor supplied or services each asset.',
            'Every change is recorded, so you can see who changed what and why.',
            'Reports that used to take hours can be built and downloaded in minutes.',
          ],
        },
      ],
    },
    {
      id: 'how-modules-connect',
      title: 'How assets, partners and issues work together',
      summary: 'Assets sit in the middle. Partners and issues are linked to them.',
      keywords: ['connected', 'relationship', 'link', 'vendors', 'issues', 'flow'],
      blocks: [
        {
          type: 'text',
          text: 'Think of an asset as a folder. Everything about that item is kept inside it.',
        },
        {
          type: 'steps',
          title: 'A typical journey',
          steps: [
            'You buy a laptop from a vendor. The vendor is saved as a Business Partner.',
            'You add the laptop as an asset and link it to that partner (for example “Purchased From”).',
            'resolve gives the laptop an Asset ID and a QR code. You stick the QR code on the laptop.',
            'Later, someone finds a problem with the laptop and reports it. This creates an issue linked to the laptop.',
            'Your team handles the issue until it is resolved. The laptop’s page shows the full history.',
          ],
        },
        {
          type: 'tip',
          text: 'Open any asset to see its partners, maintenance history and past issues together.',
        },
      ],
      links: [
        { label: 'Go to Assets', href: '/dashboard/assets', tab: 'assets' },
        { label: 'Go to Business Partners', href: '/dashboard/partners', tab: 'businessPartners' },
        { label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' },
      ],
    },
    {
      id: 'finding-your-way',
      title: 'Finding your way around',
      summary: 'The menu on the left, what the sections mean, and why you may not see every page.',
      keywords: ['menu', 'sidebar', 'navigation', 'sign out', 'logout', 'mobile', 'help button'],
      blocks: [
        {
          type: 'list',
          title: 'The menu',
          items: [
            'The menu is on the left. On a phone, tap the ☰ button at the top to open it.',
            'Pages are grouped into Core, Manage, Analytics, Admin and Settings.',
            'Profile is always in the menu, under Settings.',
            'Sign out is at the bottom of the menu.',
            'The ? button at the top opens this Help Centre from any page.',
          ],
        },
        {
          type: 'note',
          text: 'Your administrator decides which pages your role can see. If a page in this guide is missing from your menu, your role does not include it. Ask your administrator if you need it.',
        },
      ],
    },
    {
      id: 'first-steps-for-admins',
      title: 'Setting up resolve for your organisation',
      summary: 'A suggested order for the first setup, if you are responsible for it.',
      keywords: ['setup', 'onboarding', 'first time', 'admin', 'start'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Check your organisation details, currency and time zone on the Organization page.',
            'Build your locations (buildings, floors, rooms) on the Locations page.',
            'Review the asset templates. They decide which details you record for each type of asset.',
            'Add your assets one by one, or import them from an Excel or CSV file.',
            'Add the vendors and suppliers you work with under Business Partners.',
            'Create roles and add your team on the Users & Roles page.',
            'Download the QR codes and stick them on your assets.',
          ],
        },
        {
          type: 'tip',
          text: 'You do not need to finish everything on day one. Many teams start by importing their existing asset spreadsheet.',
        },
      ],
      links: [
        { label: 'Organization', href: '/dashboard/organization', tab: 'organization' },
        { label: 'Locations', href: '/dashboard/locations', tab: 'locations' },
        { label: 'Asset templates', href: '/dashboard/assets/templates', tab: 'assets' },
        { label: 'Users & Roles', href: '/dashboard/roles', tab: 'roles' },
      ],
    },
  ],
};

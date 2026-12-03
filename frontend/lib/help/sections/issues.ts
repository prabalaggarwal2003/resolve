import type { HelpSection } from '../types';

export const issueManagement: HelpSection = {
  id: 'issues',
  title: 'Issue management',
  description: 'Report a problem with an asset, track your report, and handle tickets as a team.',
  icon: '🔔',
  routes: ['/dashboard/issues'],
  topics: [
    {
      id: 'what-are-issues',
      title: 'What is an issue?',
      summary: 'A problem reported about an asset. Reporting and managing are two different jobs.',
      keywords: ['issue', 'ticket', 'problem', 'complaint', 'report vs manage'],
      blocks: [
        {
          type: 'text',
          text: 'An issue (also called a ticket) is a problem with an asset, such as a printer that will not print. Every ticket is linked to the asset it is about and gets an ID like TKT-2026-001.',
        },
        {
          type: 'list',
          title: 'Reporting an issue',
          items: [
            'Anyone can do it — no resolve account is needed.',
            'You scan the asset’s QR code, describe the problem and confirm your email.',
            'You get a tracking token so you can check progress later.',
          ],
        },
        {
          type: 'list',
          title: 'Managing issues',
          items: [
            'Done by your team inside resolve, on the Issues page.',
            'The team assigns the ticket, works on it, resolves it and closes it.',
            'What you can do depends on your role’s ticket permissions.',
          ],
        },
        {
          type: 'note',
          text: 'Tickets are created when someone reports a problem through an asset’s QR code. If several people report the same problem, their reports can be added to one ticket.',
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'report-an-issue',
      title: 'Report a problem with an asset',
      summary: 'Scan the QR code on the asset and follow the steps. No login needed.',
      keywords: ['report', 'qr', 'scan', 'raise issue', 'new issue', 'otp', 'verification code', 'employee id'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Scan the QR code on the asset with your phone camera.',
            'Check the open tickets shown. If your problem is already listed, you may not need to report it again.',
            'Tap Report an issue.',
            'If asked, enter your Employee ID. A code is sent to the email your organisation has on file.',
            'Choose the issue type, such as Not Working, Damage or Repair.',
            'Fill in your name, email and the details of the problem.',
            'Confirm your email with the 6-digit code sent to you.',
            'Tap Submit report.',
          ],
        },
        {
          type: 'text',
          text: 'If an open ticket already exists for the same asset and issue type, you can add your report to it or create a new ticket.',
        },
        {
          type: 'tip',
          text: 'After submitting, copy and save your tracking token. You need it to check your report later.',
        },
        {
          type: 'note',
          text: 'You cannot report a problem while the asset is under maintenance. You can only send one report per asset every 10 minutes.',
        },
      ],
    },
    {
      id: 'track-a-report',
      title: 'Track your report',
      summary: 'See the status of a problem you reported, and tell the team if it is still not fixed.',
      keywords: ['track', 'tracking token', 'status', 'follow up', 'still broken', 'request attention'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Use the Track my report link shown after you submitted, or scan the asset’s QR code and tap Track my report.',
            'Paste your tracking token and tap View status.',
            'You can see the ticket status, who it is assigned to and when it was last updated.',
          ],
        },
        {
          type: 'list',
          title: 'Progress steps',
          items: ['Reported', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
        },
        {
          type: 'tip',
          text: 'If the ticket is marked resolved but the problem is still there, describe what is wrong and tap Request attention. This tells the team without creating a duplicate ticket.',
        },
        {
          type: 'text',
          text: 'You can also look up a ticket by its ID in the “Check issue status” box on the asset’s QR page.',
        },
      ],
    },
    {
      id: 'ticket-list',
      title: 'Find and filter tickets',
      summary: 'Use the Issues page to see all tickets, or only the ones for you.',
      keywords: ['tickets', 'list', 'filter', 'search', 'my tickets', 'sla', 'escalated'],
      blocks: [
        {
          type: 'list',
          items: [
            'All Tickets shows every ticket you are allowed to see. My Tickets shows tickets assigned to you or reported by you.',
            'Search by ticket ID, title or reporter.',
            'Filter by type, priority, severity, department, team, handler and escalation.',
            'Tick New reports to see tickets with reports nobody has looked at yet.',
            'Click a status at the top to see only tickets in that status.',
            'The SLA column shows how much time is left to resolve the ticket, or “Breached” if it is late. See “How SLA deadlines are set”.',
          ],
        },
        {
          type: 'note',
          text: 'If you are linked to a department, you may only see tickets for that department’s assets and tickets assigned to you.',
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'statuses',
      title: 'Ticket statuses explained',
      summary: 'What each status means and the usual order.',
      keywords: ['status', 'statuses', 'workflow', 'new', 'triaged', 'assigned', 'in progress', 'waiting', 'resolved', 'verified', 'closed', 'cancelled'],
      blocks: [
        {
          type: 'list',
          items: [
            'New — just reported, not looked at yet.',
            'Triaged — checked and understood.',
            'Assigned — a person (handler) is responsible for it.',
            'In Progress — someone is working on it.',
            'Waiting — on hold, for example waiting for a part.',
            'Resolved — the fix is done.',
            'Verified — someone has checked the fix works.',
            'Closed — finished.',
            'Cancelled — not going ahead.',
          ],
        },
        {
          type: 'text',
          text: 'Your organisation can add its own statuses. They appear on the Issues page alongside these.',
        },
        {
          type: 'note',
          text: 'By default a ticket must be Verified before it can be Closed, and the person who resolved it cannot verify it. Your organisation can change this.',
        },
      ],
    },
    {
      id: 'change-status',
      title: 'Move a ticket through its steps',
      summary: 'Change status, resolve, verify, close or reopen a ticket.',
      keywords: ['change status', 'transition', 'resolve', 'verify', 'close', 'reopen', 'resolution'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the ticket.',
            'In the Transitions box, click Move to and the next status.',
            'If asked, enter a reason, resolution details or verification notes.',
            'Click Confirm.',
          ],
        },
        {
          type: 'list',
          items: [
            'You can only move to Assigned after a handler has been chosen.',
            'Resolving needs resolution details — what was done to fix it.',
            'Verifying needs verification notes.',
            'Reopening a ticket needs a reason.',
          ],
        },
        {
          type: 'note',
          text: 'You only see the moves your role allows. For example, some roles can resolve tickets but not close them.',
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'assign-tickets',
      title: 'Assign a ticket',
      summary: 'Choose the department, team and person responsible.',
      keywords: ['assign', 'handler', 'team', 'department', 'reassign', 'owner'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the ticket and find the Assignment box on the right.',
            'Choose a Department and click Save department.',
            'Choose a Team and click Save team.',
            'Choose a Handler (a resolve user) and click Save handler.',
          ],
        },
        {
          type: 'list',
          items: [
            'The handler is the one person responsible. The ticket then shows in their My Tickets.',
            'Department and team are optional and can be set on their own.',
            'You cannot remove the handler while the status is Assigned. Change the status first, or pick another handler.',
          ],
        },
        {
          type: 'tip',
          text: 'Tickets can also be assigned automatically when they are created. See “Automation and escalation rules”.',
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'comments-and-notes',
      title: 'Comments, notes and reports on a ticket',
      summary: 'Talk about a ticket, keep staff-only notes and acknowledge reports.',
      keywords: ['comment', 'internal note', 'acknowledge', 'reports', 'related contact', 'priority', 'due date', 'tags'],
      blocks: [
        {
          type: 'list',
          items: [
            'Comments — type in “Add a comment…” and click Post comment.',
            'Internal notes — staff-only notes. Type and click Add note.',
            'Reports — every report linked to the ticket. Click Mark acknowledged once you have read a new report.',
            'Related contact persons — link people such as a vendor technician, with a short note on how they are related.',
            'Details — change the priority or severity if your role allows it.',
            'Due date / time, and Tags, can be set on the right side.',
            'Activity timeline — every change made to the ticket.',
          ],
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'escalate',
      title: 'Escalate a ticket',
      summary: 'Pass an urgent or stuck ticket to someone else, and raise its priority.',
      keywords: ['escalate', 'escalation', 'urgent', 'priority', 'level'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'Open the ticket and click Escalate ticket.',
            'Enter the reason.',
            'Choose the user to escalate to. Optionally choose a team and department.',
            'Tick Increase priority and choose the new priority if needed.',
            'Click Confirm escalation.',
          ],
        },
        {
          type: 'text',
          text: 'Each escalation raises the ticket’s escalation level and notifies the new handler. Escalated tickets show a level badge, such as L1, on the Issues page.',
        },
      ],
      links: [{ label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' }],
    },
    {
      id: 'sla-deadlines',
      title: 'How SLA deadlines are set',
      summary: 'What SLA means, and how resolve sets the due time when someone reports a problem.',
      keywords: [
        'sla',
        'deadline',
        'due date',
        'resolution due',
        'response due',
        'breached',
        'priority hours',
        'service level',
      ],
      blocks: [
        {
          type: 'text',
          text: 'SLA (Service Level Agreement) is the time resolve gives your team to handle a ticket. When someone reports a problem, resolve sets these deadlines automatically — you do not need to enter them.',
        },
        {
          type: 'steps',
          title: 'What happens after a report is submitted',
          steps: [
            'A ticket is created with a priority (from the report form, or your organisation’s default priority — usually Medium).',
            'Resolve looks up how many hours that priority allows.',
            'It sets a resolution due time that many hours from now. That is what the Issues list shows in the SLA column.',
            'It also sets a response due time — the same window, but never longer than 4 hours.',
          ],
        },
        {
          type: 'list',
          title: 'Default time to resolve by priority',
          items: [
            'Critical — 4 hours',
            'High — 8 hours',
            'Medium — 24 hours',
            'Low — 72 hours',
          ],
        },
        {
          type: 'list',
          title: 'When a different deadline is used',
          items: [
            'If an auto-assignment rule matches the new ticket and includes its own Resolution SLA hours, that number is used instead of the priority default.',
            'Staff can still change the due date on the ticket later, if their role allows it.',
          ],
        },
        {
          type: 'note',
          text: 'The Issues list shows time left under SLA, or “Breached” if the resolution due time has passed. Escalation rules can fire when SLA reaches a percentage, when it is breached, or when a ticket stays open too long — see “Automation and escalation rules”.',
        },
        {
          type: 'tip',
          text: 'Your organisation’s default priority (under Configuration → Settings) decides the SLA for public reports that do not pick a priority. Changing a ticket’s priority later does not automatically recalculate the SLA already saved on that ticket.',
        },
      ],
      links: [
        { label: 'Go to Issues', href: '/dashboard/issues', tab: 'issues' },
        { label: 'Automation & Escalations', href: '/dashboard/issues/automation', ticketAction: 'manage_config' },
        { label: 'Configuration', href: '/dashboard/issues/settings', tab: 'issues' },
      ],
    },
    {
      id: 'automation',
      title: 'Automation and escalation rules',
      summary: 'Assign new tickets automatically, and escalate tickets that are running late.',
      keywords: ['automation', 'auto assign', 'auto-assignment', 'escalation rule', 'sla', 'sla breached', 'deadline'],
      blocks: [
        {
          type: 'text',
          text: 'Every new ticket gets an SLA deadline when it is created. See “How SLA deadlines are set” for the defaults by priority. Use the rules below to assign tickets and escalate ones that are running late.',
        },
        {
          type: 'steps',
          title: 'Add an auto-assignment rule',
          steps: [
            'On the Issues page, click Automation & Escalations.',
            'Open Auto-assignment and click + Add rule.',
            'Give it a name. Under “When ticket matches”, pick the asset category, issue type, priority, location or department. Leave a group empty to match anything.',
            'Under “Then assign”, pick the user, and optionally a team, department and a different Resolution SLA (hours). That custom SLA replaces the priority default for matching tickets.',
            'Click Save rule. Rules with a lower sort order are checked first.',
          ],
        },
        {
          type: 'steps',
          title: 'Add an escalation rule',
          steps: [
            'Open the Escalation tab and click + Add rule.',
            'Choose which tickets it applies to.',
            'Add a trigger: SLA reaches a percentage, SLA breached, or unresolved for a number of hours.',
            'Choose the actions: notify people, increase the priority, and/or reassign the ticket.',
            'Click Save rule.',
          ],
        },
        {
          type: 'tip',
          text: 'Escalation rules are checked automatically every 10 minutes. Click Run check now to check straight away.',
        },
      ],
      links: [{ label: 'Automation & Escalations', href: '/dashboard/issues/automation', ticketAction: 'manage_config' }],
    },
    {
      id: 'issue-configuration',
      title: 'Set up statuses, issue types and forms',
      summary: 'Choose the statuses, priorities, issue types and questions on the report form.',
      keywords: ['configuration', 'settings', 'issue types', 'form fields', 'priorities', 'severities', 'ticket prefix', 'custom status'],
      blocks: [
        {
          type: 'steps',
          steps: [
            'On the Issues page, click Configuration.',
            'Statuses — add your own statuses, choose colours, and mark which ones count as closed.',
            'Issue types — add types and build the form reporters fill in. Click + Add field to add a question, and tick Req to make it required.',
            'Priorities and Severities — add, rename or recolour them.',
            'Settings — set the ticket ID prefix, default priority, default issue type, and whether tickets need verification before closing.',
            'Click Save changes.',
          ],
        },
        {
          type: 'note',
          text: 'The default priority in Settings is used when a report does not choose one. That priority drives the automatic SLA deadline — see “How SLA deadlines are set”.',
        },
        {
          type: 'tip',
          text: 'In asset templates, use On report and Read-only to choose which asset details reporters see, and which they can fill in.',
        },
      ],
      links: [{ label: 'Configuration', href: '/dashboard/issues/settings', tab: 'issues' }],
    },
    {
      id: 'contacts-and-teams',
      title: 'Contacts and teams',
      summary: 'Keep outside contacts and build teams for assigning tickets.',
      keywords: ['contacts', 'teams', 'groups', 'external contact'],
      blocks: [
        {
          type: 'list',
          items: [
            'Org users / roles — the resolve users who can be handlers.',
            'Contacts — outside people, such as a technician. Contacts cannot be handlers; link them to tickets as related contact persons.',
            'Teams — groups used when assigning tickets.',
          ],
        },
        {
          type: 'steps',
          title: 'Add a contact or team',
          steps: [
            'On the Issues page, click Contacts.',
            'Open the Contacts tab, fill in the name and details, and click Add contact.',
            'Or open the Teams tab, enter a team name, pick members and click Add team.',
          ],
        },
      ],
      links: [{ label: 'Contacts & teams', href: '/dashboard/issues/contacts', tab: 'issues' }],
    },
    {
      id: 'employee-roster',
      title: 'Employee roster for reporting',
      summary: 'Import your employees so reporters confirm who they are with their Employee ID.',
      keywords: ['employees', 'roster', 'employee id', 'import employees', 'verification'],
      blocks: [
        {
          type: 'text',
          text: 'The employee roster is separate from resolve users. Once you import it, people reporting an issue are asked for their Employee ID, and a code is sent to the email on file.',
        },
        {
          type: 'steps',
          title: 'Import employees',
          steps: [
            'On the Issues page, click Employees.',
            'Open Import CSV / Excel. Click Download template CSV if you need a starting file.',
            'Upload your file.',
            'Match your columns to Employee ID, Name, Email, Phone, Department and Team.',
            'Choose what happens if an employee ID already exists: Update existing, Skip or Stop.',
            'Leave “Auto-generate missing employee IDs” ticked to create IDs for rows without one.',
            'Click Validate, check the results, then click Import employees.',
          ],
        },
        {
          type: 'list',
          items: [
            'Generated IDs look like ACME-SALES-0001 — your organisation name, the department (or team, or EMP), and a number.',
            'The numbers carry on from where the last import finished.',
            'You can also add, edit or deactivate one employee at a time on the Roster tab.',
          ],
        },
        {
          type: 'note',
          text: 'Employee ID checks on the report form start once employees have been imported from a file.',
        },
      ],
      links: [{ label: 'Employees', href: '/dashboard/issues/employees', tab: 'issues' }],
    },
  ],
};

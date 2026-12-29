'use client';

import { useState } from 'react';
import { Reveal, SectionLabel } from './Reveal';

type FaqItem = { q: string; a: string };

const FAQ_TOPICS: { id: string; label: string; items: FaqItem[] }[] = [
  {
    id: 'features',
    label: 'Features',
    items: [
      {
        q: 'Can we customise resolve for our organisation?',
        a: 'Yes. You can customise fields, asset categories, templates and user permissions to suit your organisation’s requirements.',
      },
      {
        q: 'Can we manage different types of assets?',
        a: 'Yes. You can manage IT equipment, furniture, machinery, infrastructure and other physical assets in one place.',
      },
      {
        q: 'Can resolve be used across multiple departments?',
        a: 'Yes. You can organise users, assign responsibilities and manage access based on departments and roles.',
      },
      {
        q: 'Can we assign issues to specific employees or teams?',
        a: 'Yes. Issues can be assigned to the relevant users, teams or departments for resolution and tracking.',
      },
      {
        q: 'Can we manage vendors and suppliers?',
        a: 'Yes, on the Pro and Premium plans. You can maintain business partner details, contacts, contracts, invoices and their linked assets.',
      },
      {
        q: 'Can different users have different levels of access?',
        a: 'Yes. Role-based permissions let you control what each user can view and manage.',
      },
    ],
  },
  {
    id: 'data',
    label: 'Your data',
    items: [
      {
        q: 'Can we import our existing asset data?',
        a: 'Yes. You can import existing records from Excel or CSV files instead of adding everything manually.',
      },
      {
        q: 'Can we export our organisation’s data?',
        a: 'Yes. You can export your asset lists, reports and audit logs for your records and further use.',
      },
      {
        q: 'Can we track changes made by users?',
        a: 'Yes. Audit logs help you track important activities and changes within your organisation.',
      },
    ],
  },
  {
    id: 'plans',
    label: 'Plans and pricing',
    items: [
      {
        q: 'What is the difference between Free, Pro and Premium?',
        a: 'The plans differ in available features and usage limits. You can compare them in the pricing section just below.',
      },
      {
        q: 'Can we upgrade our plan later?',
        a: 'Yes. You can upgrade whenever your organisation needs additional features or higher usage limits.',
      },
      {
        q: 'Do we need to pay separately for every employee?',
        a: 'No. Each plan has one price and includes a set number of users. The limits are listed in the pricing section below.',
      },
      {
        q: 'Can we try resolve before buying a paid plan?',
        a: 'Yes. You can start with the Free plan and explore resolve before deciding whether to upgrade.',
      },
    ],
  },
  {
    id: 'start',
    label: 'Getting started',
    items: [
      {
        q: 'Do we need technical knowledge to use resolve?',
        a: 'No. resolve is designed to be easy to use, even for people who aren’t technically experienced.',
      },
      {
        q: 'How long does it take to get started?',
        a: 'You can create your organisation and start adding assets immediately. The time needed for a full setup depends on the size and requirements of your organisation.',
      },
      {
        q: 'Can we start with just one department?',
        a: 'Yes. You can begin with a single department and expand across your organisation whenever you’re ready.',
      },
      {
        q: 'What if we need help setting up?',
        a: 'You can reach out to our support team for help with setup and usage. Our email and phone number are at the bottom of this page.',
      },
    ],
  },
];

const ORG_TYPES = ['Colleges', 'Schools', 'Offices', 'Factories', 'Government'];
const QR_STEPS = ['Scan', 'Report', 'Track'];

const CARD =
  'h-full rounded-2xl border border-gray-700/50 bg-gray-900/60 p-6 backdrop-blur-sm hover:border-gray-600/60 transition-colors';
const QUESTION = 'text-lg font-bold text-gray-100 tracking-tight mb-2';
const ANSWER = 'text-[15px] text-gray-400 leading-relaxed';

function FaqRow({
  item,
  id,
  open,
  onToggle,
}: {
  item: FaqItem;
  id: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`rounded-xl border transition-colors ${
        open
          ? 'border-gray-600/70 bg-gray-800/50'
          : 'border-gray-700/40 bg-gray-900/40 hover:border-gray-600/60'
      }`}
    >
      <h4>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-[15px] font-semibold text-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-400"
        >
          {item.q}
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-300 ${
              open ? 'rotate-180' : ''
            }`}
          >
            <path d="M5 7.5l5 5 5-5" />
          </svg>
        </button>
      </h4>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className="grid"
        style={{
          gridTemplateRows: open ? '1fr' : '0fr',
          visibility: open ? 'visible' : 'hidden',
          transition: 'grid-template-rows 0.3s ease, visibility 0.3s',
        }}
      >
        <div className="overflow-hidden">
          <p className={`${ANSWER} px-5 pb-5`}>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function LandingFaq() {
  const [topicId, setTopicId] = useState(FAQ_TOPICS[0].id);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="relative z-10 w-full py-24 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-12">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
            Questions, answered
          </h2>
        </Reveal>

        {/* Main questions: always open */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Reveal className="md:col-span-4">
            <div className={`${CARD} sm:p-8 flex flex-col justify-center`}>
              <h3 className="text-2xl font-extrabold text-gray-100 tracking-tight mb-3">
                What is resolve?
              </h3>
              <p className="text-lg text-gray-400 leading-relaxed">
                A platform that helps organisations manage their assets, track operational issues
                and manage business partners, all in one place.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-2" delay={60}>
            <div className="h-full rounded-2xl border border-emerald-500/25 bg-gray-900/60 p-6 backdrop-blur-sm">
              <p aria-hidden className="text-4xl font-extrabold text-emerald-300/90 tracking-tight mb-4">
                ₹0
              </p>
              <h3 className={QUESTION}>Is it really free for life?</h3>
              <p className={ANSWER}>
                Yes. The Free plan has no trial period or expiry date. You can keep using it without
                paying.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3">
            <div className={CARD}>
              <h3 className={QUESTION}>Will it fit our organisation?</h3>
              <p className={ANSWER}>
                Yes, if you have day-to-day operations to manage. resolve works for businesses and
                public institutions alike.
              </p>
              <ul className="flex flex-wrap gap-2 mt-5">
                {ORG_TYPES.map((type) => (
                  <li
                    key={type}
                    className="text-xs font-semibold text-gray-300 px-3 py-1.5 rounded-lg border border-gray-700/60 bg-gray-950/50"
                  >
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={60}>
            <div className={CARD}>
              <h3 className={QUESTION}>How does QR reporting work?</h3>
              <p className={ANSWER}>
                Attach a unique QR code to an asset. Anyone who scans it can report an issue without
                a resolve account. They just verify their email with a one-time code.
              </p>
              <ol className="flex flex-wrap items-center gap-y-2 mt-5">
                {QR_STEPS.map((step, i) => (
                  <li key={step} className="flex items-center text-xs font-semibold text-gray-300">
                    {i > 0 && (
                      <span
                        aria-hidden
                        className="mx-2 h-px w-5 bg-gradient-to-r from-gray-600 to-gray-500"
                      />
                    )}
                    <span className="px-3 py-1.5 rounded-lg border border-gray-700/60 bg-gray-950/50">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3">
            <div className={CARD}>
              <h3 className={QUESTION}>Is our data secure?</h3>
              <p className={ANSWER}>
                Each organisation has its own separate workspace and data. Inside yours, access
                controls and user permissions decide who can see and manage what.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={60}>
            <div className={CARD}>
              <h3 className={QUESTION}>What if we cancel a paid plan?</h3>
              <p className={ANSWER}>
                You keep its benefits until the subscription end date, then move to the Free plan
                and its limits. Your existing data is not automatically deleted.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Everything else: pick a topic, click a question */}
        <Reveal className="mt-16">
          <h3 className="text-xl font-extrabold text-gray-100 tracking-tight mb-5">
            More questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-5 md:gap-8 items-start">
            <div role="group" aria-label="Question topics" className="flex flex-wrap md:flex-col gap-2">
              {FAQ_TOPICS.map((topic) => {
                const active = topic.id === topicId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTopicId(topic.id);
                      setOpenId(null);
                    }}
                    className={`rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-400 ${
                      active
                        ? 'border-gray-600/70 bg-gray-800/70 text-gray-100'
                        : 'border-gray-800/60 text-gray-500 hover:text-gray-300 hover:border-gray-700/60'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <div className="md:min-h-[400px]">
              {FAQ_TOPICS.map((topic) => (
                <div
                  key={topic.id}
                  className={topic.id === topicId ? 'flex flex-col gap-2.5' : 'hidden'}
                >
                  {topic.items.map((item, i) => {
                    const id = `faq-${topic.id}-${i}`;
                    return (
                      <FaqRow
                        key={id}
                        id={id}
                        item={item}
                        open={openId === id}
                        onToggle={() => setOpenId(openId === id ? null : id)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

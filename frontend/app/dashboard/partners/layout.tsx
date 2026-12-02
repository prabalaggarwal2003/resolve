'use client';

import { useEffect, useState } from 'react';
import PartnersModuleNav from '@/components/partners/PartnersModuleNav';
import LoadingSpinner from '@/components/LoadingSpinner';
import {
  UpgradePrompt,
  canAccessFeature,
  fetchOrgSubscription,
  getStoredSubscription,
} from '@/lib/subscriptionUtils';
import { apiUrl } from '@/lib/api';

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [tier, setTier] = useState(() => getStoredSubscription().tier);
  const [isExpired, setIsExpired] = useState(() => getStoredSubscription().isExpired);

  useEffect(() => {
    let cancelled = false;
    fetchOrgSubscription(apiUrl).then((sub) => {
      if (cancelled) return;
      setTier(sub.tier);
      setIsExpired(sub.isExpired);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const hasAccess = canAccessFeature(tier, 'businessPartners') && !isExpired;

  if (loading) return <LoadingSpinner message="Loading…" />;

  if (!hasAccess) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-xl font-semibold text-gray-100 mb-4">Business Partners</h1>
        <UpgradePrompt feature="Business Partners" />
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-100">Business Partners</h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage vendors, suppliers, manufacturers, and every external organization you work with.
        </p>
      </div>
      <PartnersModuleNav />
      {children}
    </div>
  );
}

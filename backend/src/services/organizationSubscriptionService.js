const TIER_LIMITS = {
  free: { assets: 50, users: 5 },
  pro: { assets: 200, users: 10 },
  premium: { assets: 1000, users: 20 },
};

/** Org subscription status — available to all members for feature gating. */
export function getOrganizationSubscriptionStatus(org) {
  if (!org) {
    return {
      tier: 'free',
      plan: 'monthly',
      isExpired: false,
      daysRemaining: null,
      limits: TIER_LIMITS.free,
      canUpgrade: true,
      subscriptionStartDate: null,
      subscriptionEndDate: null,
      razorpaySubscriptionId: null,
      cancelAtPeriodEnd: false,
      cancelledAt: null,
      canCancel: false,
      canReactivate: false,
    };
  }

  const now = new Date();
  const isExpired = Boolean(org.subscriptionEndDate && org.subscriptionEndDate < now);

  let daysRemaining = null;
  if (org.subscriptionEndDate && !isExpired) {
    const diff = org.subscriptionEndDate.getTime() - now.getTime();
    daysRemaining = Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  // Paid benefits continue until the end date even after cancel is scheduled.
  const storedTier = org.subscriptionTier || 'free';
  const tier = isExpired ? 'free' : storedTier;
  const limits = TIER_LIMITS[tier] || TIER_LIMITS.free;
  const cancelAtPeriodEnd = Boolean(org.cancelAtPeriodEnd) && !isExpired && tier !== 'free';
  const canCancel = !isExpired && storedTier !== 'free' && !cancelAtPeriodEnd;
  const canReactivate = cancelAtPeriodEnd;

  return {
    tier,
    plan: org.subscriptionPlan || 'monthly',
    razorpaySubscriptionId: org.razorpaySubscriptionId || null,
    subscriptionStartDate: org.subscriptionStartDate || null,
    subscriptionEndDate: org.subscriptionEndDate || null,
    isExpired,
    daysRemaining,
    limits,
    canUpgrade: tier !== 'premium',
    cancelAtPeriodEnd,
    cancelledAt: cancelAtPeriodEnd ? org.cancelledAt || null : null,
    canCancel,
    canReactivate,
  };
}

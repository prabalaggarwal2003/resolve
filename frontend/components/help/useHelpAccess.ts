'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  canReadTab,
  getStoredUser,
  resolvePermissions,
  resolveTicketActions,
  type PermissionsMap,
} from '@/lib/permissions';
import type { HelpLink } from '@/lib/help';

/** Decides which help links the signed-in user may follow. Help text itself is never gated. */
export function useHelpAccess() {
  const [permissions, setPermissions] = useState<PermissionsMap | null>(null);

  useEffect(() => {
    const sync = () => setPermissions(resolvePermissions(getStoredUser()));
    sync();
    window.addEventListener('user-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('user-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const canOpen = useCallback(
    (link: HelpLink) => {
      if (link.public) return true;
      if (!permissions) return false;
      if (link.tab && !canReadTab(permissions, link.tab)) return false;
      if (link.ticketAction && !resolveTicketActions(permissions)[link.ticketAction]) return false;
      return Boolean(link.tab || link.ticketAction);
    },
    [permissions]
  );

  return { ready: permissions !== null, canOpen };
}

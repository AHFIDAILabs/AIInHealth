import { useCallback, useEffect, useState } from 'react';
import {
  fetchReportAccessMe,
  reportAccessLogout,
  registerReportAccess,
  redeemReportMagicLink,
  type ReportAccessMe,
} from '../services/reports.service';

const MAGIC_TOKEN_PARAM = 'magicToken';

// Drives the gate end-to-end. On mount: first checks for an existing valid
// session (a returning visitor's cookie) — mirrors useAlbumIndex's
// `null === "not loaded yet"` loading convention — then, if still
// unverified, checks the URL for a welcome email's magic-link token
// (buildReportMagicLinkUrl's own `?magicToken=`) and redeems it
// automatically. Either path can grant access without ever opening the gate
// modal.
export const useReportAccess = () => {
  const [me, setMe] = useState<ReportAccessMe | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const existing = await fetchReportAccessMe();
      if (cancelled) return;
      if (existing) {
        setMe(existing);
        setChecked(true);
        return;
      }

      const url = new URL(window.location.href);
      const token = url.searchParams.get(MAGIC_TOKEN_PARAM);
      if (token) {
        // Strip the token from the visible URL either way — it's single-use
        // in spirit (no reason to leave a credential sitting in the address
        // bar/browser history once it's been read), even though redeeming it
        // again would just no-op rather than fail.
        url.searchParams.delete(MAGIC_TOKEN_PARAM);
        window.history.replaceState({}, '', url.toString());
        try {
          const redeemed = await redeemReportMagicLink(token);
          if (!cancelled) setMe(redeemed);
        } catch {
          // An expired/invalid link — fall through to showing the gate
          // modal normally rather than surfacing an error for a link the
          // visitor may not have even clicked themselves (e.g. an email
          // security scanner pre-fetching it).
        }
      }
      if (!cancelled) setChecked(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const register = useCallback(async (email: string, firstName: string) => {
    const result = await registerReportAccess(email, firstName);
    setMe(result);
  }, []);

  const logout = useCallback(async () => {
    await reportAccessLogout();
    setMe(null);
  }, []);

  return {
    isVerified: me !== null,
    me,
    // Gate state isn't known yet on first paint — callers should render
    // nothing (or a skeleton) rather than flash the gate modal for a
    // returning, already-verified visitor.
    loading: !checked,
    register,
    logout,
  };
};

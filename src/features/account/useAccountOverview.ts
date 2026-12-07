import { useCallback, useEffect, useState } from 'react';
import { accountApi } from './api';
import type { AccountOverview } from './account.types';

type State =
  | { readonly status: 'loading' }
  | { readonly status: 'error' }
  | { readonly status: 'ready'; readonly overview: AccountOverview; readonly isClaiming: boolean };

export function useAccountOverview() {
  const [state, setState] = useState<State>({ status: 'loading' });

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      setState({ status: 'ready', overview: await accountApi.getOverview(), isClaiming: false });
    } catch {
      setState({ status: 'error' });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const claimUpgradeOffer = useCallback(async () => {
    setState((prev) => (prev.status === 'ready' ? { ...prev, isClaiming: true } : prev));
    try {
      setState({ status: 'ready', overview: await accountApi.claimUpgradeOffer(), isClaiming: false });
    } catch {
      setState((prev) => (prev.status === 'ready' ? { ...prev, isClaiming: false } : prev));
    }
  }, []);

  return { state, reload: load, claimUpgradeOffer };
}

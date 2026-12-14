import { useEffect, useState } from 'react';
import { authFetch } from '../../auth';

export function useDailyReward(user, onUserUpdate) {
  // ── Daily Reward chest (dock button) ─────────────────────────────────
  // The old Rewards home-widget was removed; its claim flow now lives on the
  // dock's Daily Reward button. Endpoints: GET /api/rewards/chest/:id (24h
  // cooldown) + POST /api/rewards/claim/:id (awards random coins/gems).
  const [rewardChest, setRewardChest] = useState(null);  // { available, timeLeft, lastClaim }
  const [claiming, setClaiming] = useState(false);
  const [claimNotice, setClaimNotice] = useState('');    // inline toast text
  const [nowTick, setNowTick] = useState(Date.now());    // minute tick for cooldown label

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await authFetch(`/api/rewards/chest/${user.id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) setRewardChest(data);
      } catch (err) {
        console.error('Failed to load reward chest:', err);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  // Keep the "Next chest in Xh Ym" label fresh
  useEffect(() => {
    if (!user?.id) return;
    const t = setInterval(() => setNowTick(Date.now()), 60000);
    return () => clearInterval(t);
  }, [user?.id]);

  useEffect(() => {
    if (!claimNotice) return;
    const timer = setTimeout(() => setClaimNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [claimNotice]);

  async function handleClaimReward() {
    if (!user?.id || !rewardChest?.available || claiming) return;
    setClaiming(true);
    try {
      const res = await authFetch(`/api/rewards/claim/${user.id}`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        const gainedCoins = data.coins || 0;
        const gainedGems = data.gems || 0;
        setClaimNotice(`+${gainedCoins} coins, +${gainedGems} gems!`);
        // Refresh the header currency (same onUserUpdate path the Shop uses)
        if (onUserUpdate) {
          onUserUpdate({
            ...user,
            coins: (user.coins || 0) + gainedCoins,
            gems: (user.gems || 0) + gainedGems,
          });
        }
        // A failed refresh should not leave a successful claim available again.
        setRewardChest({ available: false, lastClaim: new Date().toISOString() });
        try {
          const refresh = await authFetch(`/api/rewards/chest/${user.id}`);
          if (refresh.ok) setRewardChest(await refresh.json());
        } catch { /* keep local state */ }
      } else {
        setClaimNotice(data.message || 'Chest already claimed today');
      }
    } catch (err) {
      console.error('Failed to claim chest:', err);
      setClaimNotice('Claim failed — try again.');
    }
    setClaiming(false);
  }

  // Availability + "Next chest in Xh Ym" (from lastClaim + 24h; server timeLeft fallback)
  const rewardAvailable = !!rewardChest?.available;
  let rewardCooldownLabel = rewardChest?.timeLeft ? `Next chest in ${rewardChest.timeLeft}` : 'Next chest soon';
  if (!rewardAvailable && rewardChest?.lastClaim) {
    const next = new Date(rewardChest.lastClaim).getTime() + 24 * 60 * 60 * 1000;
    const diff = next - nowTick;
    if (diff > 0) {
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      rewardCooldownLabel = `Next chest in ${h}h ${m}m`;
    }
  }


  return { claiming, claimNotice, handleClaimReward, rewardAvailable, rewardCooldownLabel };
}

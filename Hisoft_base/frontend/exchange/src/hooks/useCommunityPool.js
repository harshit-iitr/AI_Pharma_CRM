import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

/**
 * Shared hook to hydrate and persist community pool boards against /api/v1/community-shares.
 */
export function useCommunityPool(shareType, initialItems = []) {
  const [items, setItems] = useState(initialItems);
  const [syncing, setSyncing] = useState(false);

  const loadShares = useCallback(async () => {
    try {
      const res = await api.get('/community-shares', { params: { type: shareType } });
      const rows = res.data?.data || [];
      if (rows.length > 0) {
        const mapped = rows.map((r) => ({
          ...(r.meta_json && typeof r.meta_json === 'object' ? r.meta_json : {}),
          id: r.id,
          db_id: r.id,
          title: r.meta_json?.title || r.title,
          is_from_db: true,
        }));
        const existingTitles = new Set(mapped.map((m) => String(m.title || '').toLowerCase()));
        const remainingDefaults = initialItems.filter(
          (d) => !existingTitles.has(String(d.title || d.name || d.hostName || '').toLowerCase())
        );
        setItems([...mapped, ...remainingDefaults]);
      }
    } catch {
      // Retain starter cards when offline or unauthenticated
    }
  }, [shareType]);

  useEffect(() => {
    loadShares();
  }, [loadShares]);

  const createShare = async (itemPayload, apiMeta = {}) => {
    const tempId = Date.now();
    const optimistic = { ...itemPayload, id: tempId };
    setItems((prev) => [optimistic, ...prev]);

    if (!localStorage.getItem('token')) {
      return { synced: false, item: optimistic };
    }

    setSyncing(true);
    try {
      const res = await api.post('/community-shares', {
        share_type: shareType,
        title: apiMeta.title || itemPayload.title || 'Community Post',
        description: apiMeta.description ?? itemPayload.description ?? itemPayload.condition ?? null,
        location_or_route: apiMeta.location_or_route ?? itemPayload.location ?? itemPayload.city ?? itemPayload.flat ?? null,
        target_date: apiMeta.target_date ?? itemPayload.availableUntil ?? itemPayload.moveDate ?? null,
        contact_info: apiMeta.contact_info ?? itemPayload.phone ?? itemPayload.hostPhone ?? null,
        cost_or_share: apiMeta.cost_or_share ?? (itemPayload.farePerPerson ? `₹${itemPayload.farePerPerson}` : null),
        meta_json: itemPayload,
      });

      const savedId = res.data?.share?.id;
      if (savedId) {
        setItems((prev) =>
          prev.map((row) => (row.id === tempId ? { ...row, id: savedId, db_id: savedId, is_from_db: true } : row))
        );
      }
      return { synced: true, item: res.data?.share || optimistic };
    } catch {
      return { synced: false, item: optimistic };
    } finally {
      setSyncing(false);
    }
  };

  const deleteShare = async (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (!localStorage.getItem('token')) return;
    try {
      await api.delete(`/community-shares/${id}`);
    } catch {
      // Ignore if default local item
    }
  };

  return { items, setItems, createShare, deleteShare, syncing, reload: loadShares };
}

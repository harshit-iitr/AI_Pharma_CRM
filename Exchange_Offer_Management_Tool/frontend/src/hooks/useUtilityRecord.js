import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';

/**
 * Shared hook to load and persist flatmate utility/calculator states via /api/v1/utilities.
 */
export function useUtilityRecord(utilityType, title, onHydrate) {
  const [dbSynced, setDbSynced] = useState(false);
  const [savingDb, setSavingDb] = useState(false);
  const hydrateRef = useRef(onHydrate);

  useEffect(() => {
    hydrateRef.current = onHydrate;
  }, [onHydrate]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await api.get(`/utilities/${utilityType}`);
        const d = res.data?.record?.data_json;
        if (active && d && typeof d === 'object') {
          hydrateRef.current?.(d);
          setDbSynced(true);
        }
      } catch {
        // Use defaults if not saved yet
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [utilityType]);

  const saveUtility = async (dataJson, summaryAmount = null, customTitle = null) => {
    if (!localStorage.getItem('token')) {
      return false;
    }
    setSavingDb(true);
    try {
      await api.post('/utilities', {
        utility_type: utilityType,
        title: customTitle || title,
        summary_amount: summaryAmount,
        status: 'active',
        data_json: dataJson,
      });
      setDbSynced(true);
      return true;
    } catch {
      return false;
    } finally {
      setSavingDb(false);
    }
  };

  return { dbSynced, savingDb, saveUtility };
}

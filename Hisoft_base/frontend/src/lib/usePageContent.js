import { useState, useEffect } from 'react';

/**
 * Custom React Hook to fetch dynamic, section-wise content from the database.
 * 
 * @param {string} page - The page identifier (e.g. 'home', 'about', 'utilities', 'contact')
 * @returns {Object} { content, loading, error, getSection, refresh }
 */
export function usePageContent(page) {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const res = await fetch(`${baseUrl}/dynamic-contents?page=${encodeURIComponent(page)}&format=keyed`);
      if (!res.ok) {
        throw new Error(`Failed to load content for ${page}: HTTP ${res.status}`);
      }
      const data = await res.json();
      setContent(data || {});
      setError(null);
    } catch (err) {
      console.warn(`[usePageContent] Database fetch fallback active for "${page}":`, err.message);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (page) {
      fetchContent();
    }
  }, [page]);

  /**
   * Helper to retrieve a section's fields with an optional fallback.
   * 
   * @param {string} sectionName - Section key (e.g. 'hero', 'stats')
   * @param {Object} fallback - Default data if section is not found in database
   */
  const getSection = (sectionName, fallback = {}) => {
    if (content && content[sectionName]) {
      return {
        ...fallback,
        ...content[sectionName],
        items: content[sectionName].items || fallback.items
      };
    }
    return fallback;
  };

  return { content, loading, error, getSection, refresh: fetchContent };
}

export default usePageContent;

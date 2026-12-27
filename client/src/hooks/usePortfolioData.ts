import { useEffect, useState } from 'react';

const rawBaseUrl = import.meta.env.VITE_API_URL as string | undefined;
const API_BASE_URL = rawBaseUrl ? rawBaseUrl.replace(/\/+$/, '') : '';
const REQUEST_TIMEOUT_MS = 4000;

/*
 * Loads portfolio content from the backend API while starting immediately with the
 * bundled static JSON fallback. If the free-tier API is asleep, slow, or unreachable,
 * visitors never see an empty screen or broken state.
 *
 * `<T>` is a single simple TypeScript generic representing the shape of the data
 * (e.g., ProjectItem[] or EducationData) so one small hook serves all four pages.
 */
export function usePortfolioData<T>(endpoint: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback);

  useEffect(() => {
    // Skip network calls if no API base URL is configured yet.
    if (!API_BASE_URL) {
      return;
    }

    const controller = new AbortController();
    const timerId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    async function loadFromApi() {
      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as T;
        // Guard against unexpected empty arrays/objects overwriting the bundled fallback.
        if (payload === null || payload === undefined) {
          return;
        }
        if (Array.isArray(payload) && payload.length === 0) {
          return;
        }

        setData(payload);
      } catch {
        // Network error, CORS mismatch, or cold-start timeout: keep static JSON fallback.
      } finally {
        window.clearTimeout(timerId);
      }
    }

    void loadFromApi();

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [endpoint]);

  return data;
}

import { useCallback } from 'react';
import { useAuth } from './useAuth';

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: Record<string, any>;
  headers?: Record<string, string>;
}

export function useApiCall() {
  const { getAccessToken } = useAuth();

  const call = useCallback(
    async <T,>(url: string, options: ApiOptions = {}): Promise<T> => {
      try {
        const accessToken = await getAccessToken();

        const response = await fetch(url, {
          method: options.method || 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
            ...options.headers,
          },
          body: options.body ? JSON.stringify(options.body) : undefined,
        });

        if (!response.ok) {
          throw new Error(`API Error: ${response.statusText}`);
        }

        return await response.json();
      } catch (error) {
        console.error('API call failed:', error);
        throw error;
      }
    },
    [getAccessToken]
  );

  return { call };
}

import { useState, useEffect, useCallback } from 'react';

// Generic API hook with loading states
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('API call failed:', err);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}

// Search hook
export function useSearch(initialQuery: string = '') {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Import API service dynamically to avoid SSR issues
      const { apiService } = await import('./api');
      const response = await apiService.search(searchQuery);
      setResults(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    search,
    clearResults,
  };
}

// Hot topics hook
export function useHotTopics() {
  return useApi(async () => {
    const { apiService } = await import('./api');
    return apiService.getHotTopics();
  });
}

// Recommended topics hook
export function useRecommendedTopics() {
  return useApi(async () => {
    const { apiService } = await import('./api');
    return apiService.getRecommendedTopics();
  });
}

// Exploration hook
export function useExploration(query: string) {
  return useApi(async () => {
    if (!query.trim()) return null;
    
    const { apiService } = await import('./api');
    return apiService.exploreQuery(query);
  }, [query]);
}

// Related concepts hook
export function useRelatedConcepts(query: string) {
  return useApi(async () => {
    if (!query.trim()) return [];
    
    const { apiService } = await import('./api');
    return apiService.getRelatedConcepts(query);
  }, [query]);
}

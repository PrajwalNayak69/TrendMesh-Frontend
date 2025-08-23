// API Configuration and Utilities
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

// API client with error handling
export class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${url}`, error);
      throw error;
    }
  }

  // GET request
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Create a default API client instance
export const apiClient = new ApiClient();

// API Endpoints
export const API_ENDPOINTS = {
  // Search endpoints
  search: '/api/search',
  semanticSearch: '/api/semantic-search',
  
  // Topic endpoints
  hotTopics: '/api/hot-topics',
  recommendedTopics: '/api/recommended-topics',
  
  // Exploration endpoints
  explore: '/api/explore',
  relatedConcepts: '/api/related-concepts',
  
  // Trending endpoints
  trending: '/api/trending',
  analytics: '/api/analytics',
} as const;

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  totalCount: number;
  suggestions?: string[];
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  relevanceScore: number;
  url?: string;
  metadata?: Record<string, any>;
}

export interface HotTopic {
  id: string;
  title: string;
  description: string;
  trendScore: number;
  category: string;
  imageUrl?: string;
  momentum: number;
}

export interface RecommendedTopic {
  id: string;
  title: string;
  description: string;
  category: string;
  relevanceScore: number;
  tags: string[];
}

// API Service Functions
export const apiService = {
  // Search services
  async search(query: string, filters?: any): Promise<SearchResponse> {
    return apiClient.post<SearchResponse>(API_ENDPOINTS.search, { 
      query, 
      filters 
    });
  },

  async semanticSearch(query: string, limit: number = 10): Promise<SearchResponse> {
    return apiClient.post<SearchResponse>(API_ENDPOINTS.semanticSearch, { 
      query, 
      limit 
    });
  },

  // Topic services
  async getHotTopics(limit: number = 6): Promise<HotTopic[]> {
    const response = await apiClient.get<ApiResponse<HotTopic[]>>(
      `${API_ENDPOINTS.hotTopics}?limit=${limit}`
    );
    return response.data;
  },

  async getRecommendedTopics(limit: number = 9): Promise<RecommendedTopic[]> {
    const response = await apiClient.get<ApiResponse<RecommendedTopic[]>>(
      `${API_ENDPOINTS.recommendedTopics}?limit=${limit}`
    );
    return response.data;
  },

  // Exploration services
  async exploreQuery(query: string): Promise<SearchResponse> {
    return apiClient.post<SearchResponse>(API_ENDPOINTS.explore, { query });
  },

  async getRelatedConcepts(query: string, limit: number = 6): Promise<string[]> {
    const response = await apiClient.post<ApiResponse<string[]>>(
      API_ENDPOINTS.relatedConcepts, 
      { query, limit }
    );
    return response.data;
  },

  // Analytics services
  async getTrendingData(timeframe: string = '24h'): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      `${API_ENDPOINTS.trending}?timeframe=${timeframe}`
    );
    return response.data;
  },
};

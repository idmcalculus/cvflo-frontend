import { toast } from 'react-hot-toast';
import type {
  User,
  LoginCredentials,
  RegisterCredentials,
  CV,
  CVTemplate,
  PDFDocument,
  PaginatedResponse,
  APIError as APIErrorType
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'APIError';
  }
}

class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const contentType = response.headers.get('content-type');
      const isJson = contentType?.includes('application/json');

      if (!response.ok) {
        let errorData: any = {};
        
        if (isJson) {
          try {
            errorData = await response.json();
          } catch {
            // If JSON parsing fails, use default error structure
          }
        }

        throw new APIError(
          errorData.message || errorData.detail || `HTTP ${response.status}`,
          response.status,
          errorData.code,
          errorData.details
        );
      }

      if (response.status === 204) {
        return {} as T;
      }

      if (!isJson) {
        return response.text() as unknown as T;
      }

      return await response.json();
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      
      console.error('API Request failed:', error);
      throw new APIError(
        'Network error occurred. Please check your connection.',
        0
      );
    }
  }

  // Authentication methods
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const response = await this.request<{ user: User; token: string }>(
      '/api/v1/auth/login/',
      {
        method: 'POST',
        body: JSON.stringify(credentials),
      }
    );
    
    this.setToken(response.token);
    return response;
  }

  async register(credentials: RegisterCredentials): Promise<{ user: User; token: string }> {
    const response = await this.request<{ user: User; token: string }>(
      '/api/v1/auth/register/',
      {
        method: 'POST',
        body: JSON.stringify(credentials),
      }
    );
    
    this.setToken(response.token);
    return response;
  }

  async getProfile(): Promise<User> {
    return this.request<User>('/api/v1/auth/profile/');
  }

  async changePassword(data: { old_password: string; new_password: string }): Promise<void> {
    await this.request<void>('/api/v1/auth/change-password/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async verifyEmail(data: { token: string }): Promise<void> {
    await this.request<void>('/api/v1/auth/verify-email/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<void> {
    this.setToken(null);
  }

  async forgotPassword(data: { email: string }): Promise<void> {
    await this.request<void>('/api/v1/auth/forgot-password/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async resetPassword(data: { token: string; password: string }): Promise<void> {
    await this.request<void>('/api/v1/auth/reset-password/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // CV management methods
  async getCVs(page = 1, limit = 10): Promise<PaginatedResponse<CV>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    return this.request<PaginatedResponse<CV>>(`/v1/cvs/?${params}`);
  }

  async getCV(id: string): Promise<CV> {
    return this.request<CV>(`/v1/cvs/${id}/`);
  }

  async createCV(data: Partial<CV>): Promise<CV> {
    return this.request<CV>('/api/v1/cvs/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateCV(id: string, data: Partial<CV>): Promise<CV> {
    return this.request<CV>(`/v1/cvs/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteCV(id: string): Promise<void> {
    await this.request<void>(`/v1/cvs/${id}/`, {
      method: 'DELETE',
    });
  }

  async getCVTemplates(): Promise<CVTemplate[]> {
    return this.request<CVTemplate[]>('/api/v1/cvs/templates/');
  }

  // PDF generation methods
  async getPDFs(page = 1, limit = 10): Promise<PaginatedResponse<PDFDocument>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    return this.request<PaginatedResponse<PDFDocument>>(`/v1/pdfs/?${params}`);
  }

  async generatePDF(data: {
    cv_id: string;
    template: string;
  }): Promise<PDFDocument> {
    return this.request<PDFDocument>('/api/v1/pdfs/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generatePreview(data: {
    cv_id: string;
    template: string;
  }): Promise<{ html: string }> {
    return this.request<{ html: string }>('/api/v1/pdfs/generate-preview/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async generatePDFFromHTML(data: {
    html: string;
    template: string;
  }): Promise<PDFDocument> {
    return this.request<PDFDocument>('/api/v1/pdfs/generate-pdf-from-html/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getPDFTemplates(): Promise<CVTemplate[]> {
    return this.request<CVTemplate[]>('/api/v1/pdfs/templates/');
  }

  async checkPDFHealth(): Promise<{ status: string }> {
    return this.request<{ status: string }>('/api/v1/pdfs/health/');
  }

  // Health check
  async getHealth(): Promise<{ status: string; timestamp: string }> {
    return this.request<{ status: string; timestamp: string }>('/api/v1/health/');
  }
}

export const apiClient = new APIClient(API_BASE_URL);

// React Query helper functions
export const handleAPIError = (error: unknown) => {
  if (error instanceof APIError) {
    toast.error(error.message);
    return error;
  }
  
  const unknownError = new APIError('An unexpected error occurred', 500);
  toast.error(unknownError.message);
  return unknownError;
};

export const withErrorHandling = <T extends any[], R>(
  fn: (...args: T) => Promise<R>
) => {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      throw handleAPIError(error);
    }
  };
};
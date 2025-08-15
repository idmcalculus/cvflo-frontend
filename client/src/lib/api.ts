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

        const apiError = new APIError(
          errorData.message || errorData.detail || `HTTP ${response.status}`,
          response.status,
          errorData.code,
          errorData.details
        );
        
        // Handle email verification errors from backend
        if (errorData.code === 'EMAIL_NOT_VERIFIED' || errorData.message?.toLowerCase().includes('email not verified')) {
          (apiError as any).code = 'EMAIL_NOT_VERIFIED';
          (apiError as any).email = errorData.email || errorData.details?.email;
        }
        
        throw apiError;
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
    const response = await this.request<{
      success: boolean;
      data: {
        user_id: string;
        email: string;
        first_name: string;
        last_name: string;
        full_name: string;
        is_email_verified: boolean;
        last_login_at: string;
        access_token: string;
        refresh_token: string;
        created_at?: string;
        updated_at?: string;
      };
      message: string;
    }>('/api/v1/auth/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    this.setToken(response.data.access_token);
    return {
      user: {
        id: response.data.user_id,
        email: response.data.email,
        first_name: response.data.first_name,
        last_name: response.data.last_name,
        is_email_verified: response.data.is_email_verified,
        created_at: response.data.created_at || new Date().toISOString(),
        updated_at: response.data.updated_at || response.data.last_login_at,
      },
      token: response.data.access_token
    };
  }

  async register(credentials: RegisterCredentials): Promise<{ user: User; token: string }> {
    const response = await this.request<{
      success: boolean;
      data: {
        user: User;
        verification_sent?: boolean;
      };
      message: string;
    }>('/api/v1/auth/register/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    // Registration might not return a token immediately if email verification is required
    return {
      user: response.data.user,
      token: '' // Will be set after email verification or immediate login
    };
  }

  async getProfile(): Promise<User> {
    const response = await this.request<{
      success: boolean;
      data: {
        user: User;
      };
    }>('/api/v1/auth/profile/');
    
    return response.data.user;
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
      offset: ((page - 1) * limit).toString(),
      limit: limit.toString(),
    });
    
    const response = await this.request<{
      success: boolean;
      data: {
        cvs: CV[];
        pagination: {
          total: number;
          limit: number;
          offset: number;
          has_more: boolean;
        };
      };
    }>(`/api/v1/cvs/?${params}`);
    
    return {
      results: response.data.cvs,
      count: response.data.pagination.total,
      next: response.data.pagination.has_more ? `page=${page + 1}` : undefined,
      previous: page > 1 ? `page=${page - 1}` : undefined,
    };
  }

  async getCV(id: string): Promise<CV> {
    const response = await this.request<{
      success: boolean;
      data: {
        cv: CV;
      };
    }>(`/api/v1/cvs/${id}/`);
    
    return response.data.cv;
  }

  async createCV(data: Partial<CV>): Promise<CV> {
    const response = await this.request<{
      success: boolean;
      data: {
        cv_id: string;
        cv_data: any;
      };
      message: string;
    }>('/api/v1/cvs/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    // Return a CV object that matches our frontend type
    return {
      id: response.data.cv_id,
      ...response.data.cv_data,
      ...data
    } as CV;
  }

  async updateCV(id: string, data: Partial<CV>): Promise<CV> {
    const response = await this.request<{
      success: boolean;
      data: {
        cv_id: string;
        cv_data: any;
      };
      message: string;
    }>(`/api/v1/cvs/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    
    // Return a CV object that matches our frontend type
    return {
      id: response.data.cv_id,
      ...response.data.cv_data,
      ...data
    } as CV;
  }

  async deleteCV(id: string): Promise<void> {
    await this.request<void>(`/v1/cvs/${id}/`, {
      method: 'DELETE',
    });
  }

  async getCVTemplates(): Promise<CVTemplate[]> {
    const response = await this.request<{
      success: boolean;
      data: {
        templates: CVTemplate[];
      };
    }>('/api/v1/cvs/templates/');
    
    return response.data.templates;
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
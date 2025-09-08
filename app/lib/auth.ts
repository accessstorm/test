// Utility functions for authentication simulation
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface SignupResponse {
  message: string;
}

// Simulate API calls with localStorage
export const authAPI = {
  // Simulate login API call
  async login(email: string, password: string): Promise<LoginResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock validation - accept any email/password for demo
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    const mockUser: User = {
      id: '1',
      name: 'John Doe',
      email: email
    };
    
    const mockToken = 'mock-jwt-token-' + Date.now();
    
    return {
      token: mockToken,
      user: mockUser
    };
  },
  
  // Simulate signup API call
  async signup(name: string, email: string, password: string): Promise<SignupResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }
    
    return {
      message: 'User created successfully'
    };
  }
};

// localStorage utilities
export const storage = {
  setToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('jwt_token', token);
    }
  },
  
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('jwt_token');
    }
    return null;
  },
  
  removeToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('jwt_token');
    }
  },
  
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
};

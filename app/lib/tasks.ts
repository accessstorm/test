// Utility functions for tasks
export interface Task {
  _id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
}

export interface UpdateTaskRequest {
  title?: string;
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface TasksResponse {
  message: string;
  tasks: Task[];
}

export interface TaskResponse {
  message: string;
  task: Task;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('jwt_token');
  }
  return null;
};

// Real API calls to backend
export const tasksAPI = {
  // Get all tasks
  async getTasks(): Promise<Task[]> {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const data: TasksResponse = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch tasks');
    }

    return data.tasks;
  },
  
  // Create new task
  async createTask(data: CreateTaskRequest): Promise<Task> {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result: TaskResponse = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to create task');
    }

    return result.task;
  },
  
  // Update task
  async updateTask(id: string, data: UpdateTaskRequest): Promise<Task> {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result: TaskResponse = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to update task');
    }

    return result.task;
  },
  
  // Delete task
  async deleteTask(id: string): Promise<void> {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete task');
    }
  },
  
  // Get single task
  async getTask(id: string): Promise<Task> {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const result: TaskResponse = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch task');
    }

    return result.task;
  }
};

// Utility functions for tasks simulation
export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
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

// Mock tasks data
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete project documentation',
    status: 'in_progress',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Review code changes',
    status: 'pending',
    createdAt: '2024-01-14T15:30:00Z',
    updatedAt: '2024-01-14T15:30:00Z'
  },
  {
    id: '3',
    title: 'Deploy to production',
    status: 'completed',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-13T16:45:00Z'
  }
];

// Simulate API calls with localStorage
export const tasksAPI = {
  // Get all tasks
  async getTasks(): Promise<Task[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Get tasks from localStorage or return mock data
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('tasks');
      if (stored) {
        return JSON.parse(stored);
      }
    }
    
    // Initialize with mock data
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(mockTasks));
    }
    
    return mockTasks;
  },
  
  // Create new task
  async createTask(data: CreateTaskRequest): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: data.title,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Get existing tasks and add new one
    const tasks = await this.getTasks();
    const updatedTasks = [...tasks, newTask];
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    }
    
    return newTask;
  },
  
  // Update task
  async updateTask(id: string, data: UpdateTaskRequest): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const tasks = await this.getTasks();
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }
    
    const updatedTask = {
      ...tasks[taskIndex],
      ...data,
      updatedAt: new Date().toISOString()
    };
    
    tasks[taskIndex] = updatedTask;
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    return updatedTask;
  },
  
  // Delete task
  async deleteTask(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const tasks = await this.getTasks();
    const filteredTasks = tasks.filter(task => task.id !== id);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(filteredTasks));
    }
  },
  
  // Get single task
  async getTask(id: string): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const tasks = await this.getTasks();
    const task = tasks.find(task => task.id === id);
    
    if (!task) {
      throw new Error('Task not found');
    }
    
    return task;
  }
};

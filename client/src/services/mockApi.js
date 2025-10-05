// Mock API Service - Simulates backend API calls with local storage
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'calendaric_todos';
const MOCK_DELAY = 500; // Simulate network delay

// Helper to simulate async operations
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Get todos from localStorage
const getTodosFromStorage = () => {
  try {
    const todos = localStorage.getItem(STORAGE_KEY);
    return todos ? JSON.parse(todos) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

// Save todos to localStorage
const saveTodosToStorage = (todos) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

// Initialize with sample data if empty
const initializeSampleData = () => {
  const existing = getTodosFromStorage();
  if (existing.length === 0) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const sampleTodos = [
      {
        id: uuidv4(),
        title: 'Review project documentation',
        description: '<p>Go through the <strong>API specs</strong> and <em>architecture docs</em></p><ul><li>Review authentication flow</li><li>Check database schema</li></ul>',
        datetime: new Date(today.getTime() + 9 * 60 * 60 * 1000).toISOString(), // 9 AM today
        date: today.toISOString().split('T')[0],
        priority: 'high',
        status: 'in-progress',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        title: 'Team standup meeting',
        description: '<p>Daily sync with the development team</p><p>Discuss:</p><ul><li>Yesterday\'s progress</li><li>Today\'s tasks</li><li>Blockers</li></ul>',
        datetime: new Date(today.getTime() + 10 * 60 * 60 * 1000).toISOString(), // 10 AM today
        date: today.toISOString().split('T')[0],
        priority: 'medium',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        title: 'Code review',
        description: '<p>Review <strong>pull requests</strong> from team members</p><blockquote>Focus on code quality and testing</blockquote>',
        datetime: new Date(today.getTime() + 14 * 60 * 60 * 1000).toISOString(), // 2 PM today
        date: today.toISOString().split('T')[0],
        priority: 'high',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        title: 'Update dependencies',
        description: '<p>Check for package updates and security patches</p><ol><li>Run npm audit</li><li>Update packages</li><li>Run tests</li></ol>',
        datetime: new Date(today.getTime() + 24 * 60 * 60 * 1000 + 11 * 60 * 60 * 1000).toISOString(), // 11 AM tomorrow
        date: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'low',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        title: 'Client presentation',
        description: '<h2>Q4 Roadmap Presentation</h2><p>Present the upcoming features and timeline to the client</p>',
        datetime: new Date(today.getTime() + 48 * 60 * 60 * 1000 + 15 * 60 * 60 * 1000).toISOString(), // 3 PM in 2 days
        date: new Date(today.getTime() + 48 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'high',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    saveTodosToStorage(sampleTodos);
  }
};

// Initialize sample data on module load
initializeSampleData();

// Mock API methods
export const mockApi = {
  // Get all todos with optional filtering
  async getTodos(params = {}) {
    await delay(MOCK_DELAY);

    let todos = getTodosFromStorage();

    // Apply filters
    if (params.date) {
      todos = todos.filter(todo => todo.date === params.date);
    }

    if (params.startDate && params.endDate) {
      todos = todos.filter(todo =>
        todo.date >= params.startDate && todo.date <= params.endDate
      );
    }

    if (params.status) {
      todos = todos.filter(todo => todo.status === params.status);
    }

    if (params.priority) {
      todos = todos.filter(todo => todo.priority === params.priority);
    }

    // Apply sorting
    const sortField = params.sort || 'date';
    const sortOrder = params.order || 'ASC';

    todos.sort((a, b) => {
      if (sortOrder === 'ASC') {
        return a[sortField] > b[sortField] ? 1 : -1;
      } else {
        return a[sortField] < b[sortField] ? 1 : -1;
      }
    });

    // Apply pagination
    const limit = params.limit || 100;
    const offset = params.offset || 0;
    const paginatedTodos = todos.slice(offset, offset + limit);

    return {
      success: true,
      data: {
        todos: paginatedTodos,
        pagination: {
          total: todos.length,
          limit,
          offset,
          hasMore: todos.length > (offset + limit)
        }
      }
    };
  },

  // Get todo by ID
  async getTodoById(id) {
    await delay(MOCK_DELAY);

    const todos = getTodosFromStorage();
    const todo = todos.find(t => t.id === id);

    if (!todo) {
      throw new Error('Todo not found');
    }

    return {
      success: true,
      data: todo
    };
  },

  // Create new todo
  async createTodo(todoData) {
    await delay(MOCK_DELAY);

    const todos = getTodosFromStorage();

    const newTodo = {
      id: uuidv4(),
      title: todoData.title,
      description: todoData.description || '',
      datetime: todoData.datetime || new Date().toISOString(),
      date: todoData.datetime ? todoData.datetime.split('T')[0] : todoData.date,
      priority: todoData.priority || 'medium',
      status: todoData.status || 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    todos.push(newTodo);
    saveTodosToStorage(todos);

    return {
      success: true,
      data: newTodo
    };
  },

  // Update todo
  async updateTodo(id, updates) {
    await delay(MOCK_DELAY);

    const todos = getTodosFromStorage();
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      throw new Error('Todo not found');
    }

    const updatedTodo = {
      ...todos[todoIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    todos[todoIndex] = updatedTodo;
    saveTodosToStorage(todos);

    return {
      success: true,
      data: updatedTodo
    };
  },

  // Delete todo
  async deleteTodo(id) {
    await delay(MOCK_DELAY);

    const todos = getTodosFromStorage();
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      throw new Error('Todo not found');
    }

    todos.splice(todoIndex, 1);
    saveTodosToStorage(todos);

    return {
      success: true,
      data: {
        message: 'Todo deleted successfully',
        id
      }
    };
  },

  // Get statistics
  async getStats() {
    await delay(MOCK_DELAY);

    const todos = getTodosFromStorage();

    const stats = {
      total: todos.length,
      byStatus: {
        pending: todos.filter(t => t.status === 'pending').length,
        'in-progress': todos.filter(t => t.status === 'in-progress').length,
        completed: todos.filter(t => t.status === 'completed').length
      },
      byPriority: {
        low: todos.filter(t => t.priority === 'low').length,
        medium: todos.filter(t => t.priority === 'medium').length,
        high: todos.filter(t => t.priority === 'high').length
      }
    };

    return {
      success: true,
      data: stats
    };
  }
};

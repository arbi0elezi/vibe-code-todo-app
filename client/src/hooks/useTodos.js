import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export const useTodos = (filters = {}) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true); // Start with true for initial load
  const [error, setError] = useState(null);

  // Fetch todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.todos.getAll(filters);
      setTodos(response.data.todos || []);
    } catch (err) {
      setError(err.error?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Create todo (optimistic update, no loading state)
  const createTodo = async (todoData) => {
    try {
      setError(null);
      const response = await api.todos.create(todoData);
      setTodos(prev => [...prev, response.data]);
      return { success: true, data: response.data };
    } catch (err) {
      setError(err.error?.message || 'Failed to create todo');
      return { success: false, error: err.error?.message };
    }
  };

  // Update todo (optimistic update, no loading state)
  const updateTodo = async (id, updateData) => {
    try {
      setError(null);
      const response = await api.todos.update(id, updateData);
      setTodos(prev => prev.map(todo =>
        todo.id === id ? response.data : todo
      ));
      return { success: true, data: response.data };
    } catch (err) {
      setError(err.error?.message || 'Failed to update todo');
      return { success: false, error: err.error?.message };
    }
  };

  // Delete todo (optimistic update, no loading state)
  const deleteTodo = async (id) => {
    try {
      setError(null);
      await api.todos.delete(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.error?.message || 'Failed to delete todo');
      return { success: false, error: err.error?.message };
    }
  };

  // Toggle todo status
  const toggleTodoStatus = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return { success: false, error: 'Todo not found' };

    const newStatus = todo.status === 'completed' ? 'pending' : 'completed';
    return await updateTodo(id, { status: newStatus });
  };

  // Clear error
  const clearError = () => setError(null);

  // Fetch todos on mount or when filters change
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    loading,
    error,
    refetch: fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoStatus,
    clearError
  };
};

export default useTodos;

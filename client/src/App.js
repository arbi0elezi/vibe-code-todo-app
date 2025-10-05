import { useState } from 'react';
import { MAIN_VIEW_TYPES } from './constants';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import ListView from './components/views/ListView';
import CalendarView from './components/views/CalendarView';
import TodoDetailPanel from './components/todo/TodoDetailPanel';
import TodoModal from './components/todo/TodoModal';
import { useTodos } from './hooks/useTodos';
import './App.css';

function App() {
  const [mainView, setMainView] = useState(MAIN_VIEW_TYPES.CALENDAR);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState(null);

  const { todos, loading, error, createTodo, updateTodo, deleteTodo, clearError } = useTodos();

  const handleCreateTodo = (datetime) => {
    setModalInitialData({ datetime });
    setIsModalOpen(true);
  };

  const handleEditTodo = (todo) => {
    setSelectedTodo({ ...todo, editMode: true });
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(id);
      if (selectedTodo?.id === id) {
        setSelectedTodo(null);
      }
    }
  };

  const handleTodoClick = (todo) => {
    setSelectedTodo(todo);
  };

  const handleSaveTodo = async (todoData) => {
    if (todoData.id) {
      await updateTodo(todoData.id, todoData);
      setSelectedTodo({ ...todoData, editMode: false });
    } else {
      const result = await createTodo(todoData);
      if (result.success) {
        setIsModalOpen(false);
        setModalInitialData(null);
      }
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalInitialData(null);
  };

  const handleProfileClick = () => {
    alert('Profile functionality coming soon!');
  };

  const renderMainView = () => {
    const commonProps = {
      todos,
      onTodoClick: handleTodoClick,
      onEditTodo: handleEditTodo,
      onDeleteTodo: handleDeleteTodo,
      onCreateTodo: handleCreateTodo
    };

    switch (mainView) {
      case MAIN_VIEW_TYPES.LIST:
        return <ListView {...commonProps} selectedTodo={selectedTodo} />;
      case MAIN_VIEW_TYPES.CALENDAR:
        return (
          <CalendarView
            {...commonProps}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        );
      default:
        return <ListView {...commonProps} selectedTodo={selectedTodo} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        todos={todos}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onTodoClick={handleTodoClick}
        onEditTodo={handleEditTodo}
        onDeleteTodo={handleDeleteTodo}
        selectedTodo={selectedTodo}
      />

      <main className="app-main">
        <div className="calendar-container">
          {renderMainView()}
        </div>
      </main>

      {selectedTodo && (
        <TodoDetailPanel
          todo={selectedTodo}
          onSave={handleSaveTodo}
          onDelete={handleDeleteTodo}
          onClose={() => setSelectedTodo(null)}
        />
      )}

      <BottomNav
        currentView={mainView}
        onViewChange={setMainView}
        onProfileClick={handleProfileClick}
      />

      {isModalOpen && (
        <TodoModal
          initialData={modalInitialData}
          onSave={handleSaveTodo}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}

export default App;

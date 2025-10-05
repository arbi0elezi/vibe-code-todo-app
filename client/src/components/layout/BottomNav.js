import { MAIN_VIEW_TYPES } from '../../constants';
import './BottomNav.css';

const BottomNav = ({ currentView, onViewChange, onProfileClick }) => {
  const navItems = [
    {
      id: MAIN_VIEW_TYPES.LIST,
      label: 'List',
      icon: '📋'
    },
    {
      id: MAIN_VIEW_TYPES.CALENDAR,
      label: 'Calendar',
      icon: '📅'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤'
    }
  ];

  const handleItemClick = (item) => {
    if (item.id === 'profile') {
      onProfileClick?.();
    } else {
      onViewChange(item.id);
    }
  };

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__container">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`bottom-nav__item ${currentView === item.id ? 'bottom-nav__item--active' : ''}`}
            onClick={() => handleItemClick(item)}
            aria-label={`Switch to ${item.label} view`}
            aria-pressed={currentView === item.id}
          >
            <span className="bottom-nav__icon">{item.icon}</span>
            <span className="bottom-nav__label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;

import React, { useState, useEffect } from 'react';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') return 'light';
    return 'dark'; // Default
  });

  // Apply theme class on mount and changes
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navItems = [
    { id: 'intro', label: 'Giới Thiệu' },
    { id: 'education', label: 'Học Vấn' },
    { id: 'skills', label: 'Kỹ Năng' },
    { id: 'experience', label: 'Kinh Nghiệm' },
    { id: 'projects', label: 'Dự Án Nổi Bật' }
  ];

  // Map sub-projects section spy to main 'projects' menu
  const currentActive = (activeSection === 'project1' || activeSection === 'project2') ? 'projects' : activeSection;

  return (
    <header className="header-nav">
      <div className="header-brand">
        <a href="#intro" className="brand-logo-text">&lt;Annghdev/&gt;</a>
      </div>
      <div className="header-nav-right">
        <nav aria-label="Menu chính">
          <ul className="nav-list-horizontal">
            {navItems.map((item) => (
              <li
                key={item.id}
                className={`nav-item ${currentActive === item.id ? 'active' : ''}`}
                id={`nav-${item.id}`}
              >
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          id="theme-switch-btn"
          className="theme-switch-btn"
          onClick={toggleTheme}
          aria-label="Đổi giao diện"
        >
          {/* Sun icon for light mode (shown when not light-theme) */}
          <svg className="sun-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
          {/* Moon icon for dark mode (shown when light-theme active) */}
          <svg className="moon-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

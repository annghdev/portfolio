import React from 'react';

interface SidebarProps {
  onShowToast: (message: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onShowToast }) => {
  const handleLinkClick = (label: string, isAppOpener = false) => {
    if (isAppOpener) {
      onShowToast(`Đang mở ứng dụng liên hệ cho ${label}...`);
    } else {
      onShowToast(`Đang chuyển hướng tới ${label}...`);
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <div className="avatar-glow-wrapper">
          <div className="profile-avatar-container">
            <img src="/assets/profile.png" alt="Nguyễn Hữu An" className="profile-avatar" />
            <div className="avatar-status-dot" title="Sẵn sàng làm việc"></div>
          </div>
        </div>

        <h1 className="profile-name">Nguyễn Hữu An</h1>
        <p className="profile-title">.NET Developer</p>

        <div className="profile-divider"></div>

        <h3 className="panel-title" style={{ fontSize: '13px', borderBottom: 'none', marginBottom: 'var(--space-sm)', paddingBottom: 0 }}>
          Thông Tin Cá Nhân
        </h3>
        
        <div className="snapshot-list">
          {/* Date of Birth */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Ngày sinh</span>
              <span className="snapshot-value">28/03/1998</span>
            </div>
          </div>

          <div className="snapshot-divider"></div>

          {/* Phone */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Điện thoại</span>
              <span className="snapshot-value">
                <a href="tel:0967662945" onClick={() => handleLinkClick('số Điện thoại', true)}>
                  0967 662 945
                </a>
              </span>
            </div>
          </div>

          <div className="snapshot-divider"></div>

          {/* Email */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Email</span>
              <span className="snapshot-value">
                <a href="mailto:annghdev@email.com" onClick={() => handleLinkClick('địa chỉ Email', true)}>
                  annghdev@email.com
                </a>
              </span>
            </div>
          </div>

          <div className="snapshot-divider"></div>

          {/* Address */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Địa chỉ</span>
              <span className="snapshot-value" title="Quận 12, TP. Hồ Chí Minh">
                Quận 12, TP. HCM
              </span>
            </div>
          </div>

          <div className="snapshot-divider"></div>

          {/* Linkedin */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Linkedin</span>
              <span className="snapshot-value">
                <a 
                  href="https://www.linkedin.com/in/annghdev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleLinkClick('LinkedIn Profile')}
                >
                  linkedin.com/in/annghdev
                </a>
              </span>
            </div>
          </div>

          <div className="snapshot-divider"></div>

          {/* Github */}
          <div className="snapshot-item">
            <div className="snapshot-num">
              <svg viewBox="0 0 24 24">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </div>
            <div className="snapshot-content">
              <span className="snapshot-label">Github</span>
              <span className="snapshot-value">
                <a 
                  href="https://github.com/annghdev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleLinkClick('GitHub Profile')}
                >
                  github.com/annghdev
                </a>
              </span>
            </div>
          </div>

        </div>
      </div>
    </aside>
  );
};

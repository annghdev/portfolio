import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import RightSidebar from './components/RightSidebar';
import { GoTopButton } from './components/GoTopButton';
import { Toast } from './components/Toast';
import { Intro } from './sections/Intro';
import { Education } from './sections/Education';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';

function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [toastTimeoutId, setToastTimeoutId] = useState<number | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    
    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
    }
    
    const id = window.setTimeout(() => {
      setIsToastVisible(false);
    }, 3000);
    
    setToastTimeoutId(id);
  };

  useEffect(() => {
    // Detect scrollbar width for layout alignment
    const updateScrollbarWidth = () => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
    };
    
    window.addEventListener('resize', updateScrollbarWidth);
    updateScrollbarWidth();

    // IntersectionObserver for active section tracking (Scrollspy)
    const sections = document.querySelectorAll('section[id], article[id]');
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -55% 0px', // Trigger when section occupies the mid-section
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) {
            setActiveSection(id);
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('resize', updateScrollbarWidth);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleFooterLinkClick = (label: string) => {
    showToast(`Đang cuộn tới ${label}...`);
  };

  const handleExternalLinkClick = (label: string) => {
    showToast(`Đang chuyển hướng tới ${label}...`);
  };

  return (
    <>
      <div className="ambient-glow-2"></div>

      {/* Main Floating Header */}
      <Header activeSection={activeSection} />

      <div className="app-container">
        {/* Left Sticky Sidebar with Profile Info */}
        <Sidebar onShowToast={showToast} />

        {/* Main Content Area */}
        <main className="main-content">
          <Intro />
          <Education />
          <Skills />
          <Experience />
          <Projects onShowToast={showToast} />
        </main>

        {/* Right Sidebar TOC */}
        <RightSidebar activeId={activeSection} />
      </div>

      {/* Footer */}
      <footer className="footer-panel section-card">
        <div className="footer-grid">
          <div className="footer-info">
            <h3 className="footer-logo"> &copy; Annghdev 2026</h3>
            <p className="footer-desc"> .NET Developer</p>
            <p className="footer-desc"> Backend Development</p>
            <p className="footer-desc"> Software Engineer</p>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-links-title">Mục lục</h4>
            <ul className="footer-links-list">
              <li><a href="#intro" onClick={() => handleFooterLinkClick('Giới Thiệu')}>Giới Thiệu</a></li>
              <li><a href="#education" onClick={() => handleFooterLinkClick('Học Vấn')}>Học Vấn</a></li>
              <li><a href="#skills" onClick={() => handleFooterLinkClick('Kỹ Năng')}>Kỹ Năng</a></li>
              <li><a href="#experience" onClick={() => handleFooterLinkClick('Kinh Nghiệm')}>Kinh Nghiệm</a></li>
              <li><a href="#projects" onClick={() => handleFooterLinkClick('Dự Án Nổi Bật')}>Dự Án Nổi Bật</a></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-links-title">Kết nối</h4>
            <ul className="footer-links-list">
              <li>
                <a 
                  href="https://github.com/annghdev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleExternalLinkClick('GitHub Profile')}
                >
                  GitHub Profile ↗
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/annghdev/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleExternalLinkClick('LinkedIn Profile')}
                >
                  LinkedIn Profile ↗
                </a>
              </li>
              <li><a href="tel:0967662945" onClick={() => showToast('Đang mở cuộc gọi tới 0967 662 945...')}>SĐT: 0967 662 945</a></li>
              <li><a href="mailto:annghdev@email.com" onClick={() => showToast('Đang mở trình gửi Email...')}>Email: annghdev@email.com</a></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-links-title">Tài liệu tham khảo</h4>
            <ul className="footer-links-list">
              <li>
                <a 
                  href="https://learn.microsoft.com/en-us/dotnet/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleExternalLinkClick('Microsoft .NET Learn')}
                >
                  Microsoft .NET Learn ↗
                </a>
              </li>
              <li>
                <a 
                  href="https://roadmap.sh/aspnet-core" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => handleExternalLinkClick('ASP.NET Core Roadmap')}
                >
                  ASP.NET Core Roadmap ↗
                </a>
              </li>
              <li><a href="#project1" onClick={() => handleFooterLinkClick('Dự Án 01')}>Demo E-Commerce API ↗</a></li>
              <li><a href="#project2" onClick={() => handleFooterLinkClick('Dự Án 02')}>Demo Task Management ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-divider"></div>
      </footer>



      {/* Go Top Scroll Helper */}
      <GoTopButton />

      {/* Toast Notification Alert */}
      <Toast message={toastMessage} isVisible={isToastVisible} />
    </>
  );
}

export default App;

import React from 'react';
import { motion } from 'framer-motion';
import { ImageSlider } from '../components/ImageSlider';

interface ProjectsProps {
  onShowToast: (message: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onShowToast }) => {
  const p1Images = [
    { src: '/assets/project1-swagger.png', caption: 'Tài liệu API Swagger chuẩn hóa chi tiết cho lập trình viên tích hợp' },
    { src: '/assets/project1-dashboard.png', caption: 'Giao diện thống kê đơn hàng và doanh số bán hàng trong quản trị viên' }
  ];

  const p2Images = [
    { src: '/assets/project2-kanban.png', caption: 'Bảng Kanban kéo thả hỗ trợ thay đổi trạng thái công việc real-time' },
    { src: '/assets/project2-gantt.png', caption: 'Biểu đồ Gantt theo dõi tiến độ hoàn thành các giai đoạn trong dự án' }
  ];

  const handleScrollToProject = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = (label: string) => {
    onShowToast(`Đang chuyển hướng tới ${label}...`);
  };

  return (
    <motion.section 
      id="projects" 
      className="section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="section-header">
        <h2 className="section-title"><span>#05</span> Dự án nổi bật</h2>
        <span className="section-badge">Projects</span>
      </div>

      {/* Project Overview Card List */}
      <div className="projects-overview-grid">
        <motion.div 
          className="overview-card"
          onClick={() => handleScrollToProject('project1')}
          whileHover={{ y: -5, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="overview-card-header">
            <span className="overview-num">Dự Án 01</span>
            <span className="overview-tech">.NET 8 / Redis</span>
          </div>
          <h4 className="overview-title">E-Commerce Web API</h4>
          <p className="overview-desc">Hệ thống API backend toàn diện phục vụ cho nền tảng thương mại điện tử quy mô vừa.</p>
          <div className="overview-footer-links" onClick={(e) => e.stopPropagation()}>
            <a 
              href="https://github.com/annghdev/ecommerce-api" 
              target="_blank" 
              rel="noopener noreferrer"
              className="overview-link-icon" 
              title="GitHub Code"
              onClick={() => handleLinkClick('GitHub E-Commerce API')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a 
              href="https://demo.annghdev.com/ecommerce" 
              target="_blank" 
              rel="noopener noreferrer"
              className="overview-link-icon" 
              title="Web Demo"
              onClick={() => handleLinkClick('Demo E-Commerce')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="overview-card"
          onClick={() => handleScrollToProject('project2')}
          whileHover={{ y: -5, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="overview-card-header">
            <span className="overview-num">Dự Án 02</span>
            <span className="overview-tech">Blazor / SignalR</span>
          </div>
          <h4 className="overview-title">Real-time Task Manager</h4>
          <p className="overview-desc">Hệ thống quản lý công việc và dự án nội bộ, cập nhật tiến độ theo thời gian thực.</p>
          <div className="overview-footer-links" onClick={(e) => e.stopPropagation()}>
            <a 
              href="https://github.com/annghdev/task-manager" 
              target="_blank" 
              rel="noopener noreferrer"
              className="overview-link-icon" 
              title="GitHub Code"
              onClick={() => handleLinkClick('GitHub Task Manager')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a 
              href="https://demo.annghdev.com/task-manager" 
              target="_blank" 
              rel="noopener noreferrer"
              className="overview-link-icon" 
              title="Web Demo"
              onClick={() => handleLinkClick('Demo Task Manager')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      <div className="projects-container">
        {/* PROJECT 1 */}
        <motion.article 
          id="project1" 
          className="project-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="project-header-row">
            <div className="project-title-area">
              <span className="project-number">Dự Án 01</span>
              <h3 className="project-title">E-Commerce Web API Platform</h3>
            </div>
            <div className="project-tags">
              <span className="tag-solid">ASP.NET Core</span>
              <span className="tag-solid">EF Core</span>
              <span className="tag-solid">SQL Server</span>
              <span className="tag-solid">Redis</span>
              <span className="tag-solid">Docker</span>
            </div>
          </div>

          <p className="project-desc">
            Hệ thống API backend toàn diện phục vụ cho nền tảng thương mại điện tử quy mô vừa, hỗ trợ
            tích hợp cổng thanh toán trực tuyến và cơ chế bộ nhớ đệm tăng tốc độ truy xuất.
          </p>

          <div className="project-grid">
            <div className="project-bullets-area">
              <h4 className="subsection-title">Công việc thực hiện</h4>
              <ul className="timeline-bullets">
                <motion.li whileHover={{ x: 5 }}>
                  Thiết kế kiến trúc hệ thống áp dụng mô hình kiến trúc sạch <strong>Clean
                  Architecture</strong> kết hợp với pattern <strong>CQRS (MediatR)</strong> giúp tách biệt hoàn toàn nghiệp vụ đọc và ghi dữ liệu.
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  Triển khai cơ chế xác thực quyền người dùng bằng JWT Token và phân quyền chi
                  tiết cho quản trị viên, người bán hàng và người mua hàng.
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  Tích hợp cổng thanh toán <strong>VNPay</strong>, cấu hình cơ chế cache
                  <strong>Redis</strong> cho danh mục sản phẩm phổ biến giúp giảm tải truy vấn SQL Server tới 40%.
                </motion.li>
              </ul>
            </div>

            {/* Project 1 Slider */}
            <ImageSlider images={p1Images} className="project-slider" />
          </div>

          <div className="project-links">
            <motion.a 
              href="https://github.com/annghdev/ecommerce-api" 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLinkClick('GitHub E-Commerce API')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              GitHub Code
            </motion.a>
            <motion.a 
              href="https://demo.annghdev.com/ecommerce" 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLinkClick('Demo E-Commerce')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              Web Demo
            </motion.a>
          </div>
        </motion.article>

        {/* PROJECT 2 */}
        <motion.article 
          id="project2" 
          className="project-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="project-header-row">
            <div className="project-title-area">
              <span className="project-number">Dự Án 02</span>
              <h3 className="project-title">Real-time Task Management System</h3>
            </div>
            <div className="project-tags">
              <span className="tag-solid">Blazor Server</span>
              <span className="tag-solid">PostgreSQL</span>
              <span className="tag-solid">SignalR</span>
              <span className="tag-solid">Identity</span>
            </div>
          </div>

          <p className="project-desc">
            Hệ thống quản lý công việc và dự án nội bộ cho đội ngũ phát triển, cập nhật thông tin và
            tiến độ dự án theo thời gian thực (real-time).
          </p>

          <div className="project-grid">
            <div className="project-bullets-area">
              <h4 className="subsection-title">Công việc thực hiện</h4>
              <ul className="timeline-bullets">
                <motion.li whileHover={{ x: 5 }}>
                  Xây dựng ứng dụng web tương tác mượt mà bằng <strong>Blazor Server</strong> và thiết kế luồng thông tin real-time bằng <strong>SignalR</strong> để cập nhật thẻ công việc tức thì.
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  Thiết lập cơ sở dữ liệu quan hệ trên <strong>PostgreSQL</strong>, tối ưu hóa câu lệnh LINQ và thiết lập Indexing để đảm bảo hệ thống phản hồi nhanh với dữ liệu lớn.
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  Tích hợp cơ chế đăng ký/đăng nhập, phân quyền Role-based dựa trên thư viện bảo mật tiêu chuẩn <strong>ASP.NET Core Identity</strong>.
                </motion.li>
              </ul>
            </div>

            {/* Project 2 Slider */}
            <ImageSlider images={p2Images} className="project-slider" />
          </div>

          <div className="project-links">
            <motion.a 
              href="https://github.com/annghdev/task-manager" 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLinkClick('GitHub Task Manager')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              GitHub Code
            </motion.a>
            <motion.a 
              href="https://demo.annghdev.com/task-manager" 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLinkClick('Demo Task Manager')}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              Web Demo
            </motion.a>
          </div>
        </motion.article>
      </div>
    </motion.section>
  );
};

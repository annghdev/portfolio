import React from 'react';
import { motion } from 'framer-motion';

export const Experience: React.FC = () => {
  return (
    <motion.section 
      id="experience" 
      className="section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="section-header">
        <h2 className="section-title"><span>#04</span> Kinh nghiệm</h2>
        <span className="section-badge">Experience</span>
      </div>

      <div className="timeline" style={{ position: 'relative' }}>
        <div className="timeline-item">
          {/* Animated Timeline Dot */}
          <motion.div 
            className="timeline-dot"
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
            whileHover={{ scale: 1.3 }}
          />
          
          <motion.div 
            className="timeline-header"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="timeline-time">10/2025 - 3/2026</span>
            <h4 className="timeline-title">Thực tập sinh .NET</h4>
            <span className="timeline-company">Công ty TNHH Phần mềm Bảo Quốc</span>
          </motion.div>

          <motion.div 
            className="timeline-content"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ul className="timeline-bullets">
              <motion.li whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                Phát triển các tính năng và module nghiệp vụ backend cho dự án quản lý doanh nghiệp
                sử dụng <strong>ASP.NET Core Web API</strong> và <strong>C#</strong>.
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                Thiết kế, xây dựng và chuẩn hóa các endpoint RESTful API đáp ứng các tiêu chí bảo
                mật, kiểm soát lỗi chặt chẽ và tốc độ phản hồi tối ưu.
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                Tối ưu hóa các truy vấn cơ sở dữ liệu quan hệ, tích hợp các cơ chế quan hệ phức tạp
                thông qua <strong>Entity Framework Core</strong> trên hệ quản trị cơ sở dữ liệu
                <strong>SQL Server</strong>.
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                Tham gia quy trình triển khai phần mềm theo mô hình <strong>Clean
                Architecture</strong>, hỗ trợ đội ngũ viết các Unit Test tự động chất lượng bằng
                <strong>xUnit</strong> để đạt được độ tin cậy mã nguồn cao.
              </motion.li>
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

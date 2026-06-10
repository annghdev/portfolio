import React from 'react';
import { motion } from 'framer-motion';
import { ImageSlider } from '../components/ImageSlider';

export const Education: React.FC = () => {
  const gradImages = [
    { src: '/assets/anh-tot-nghiep-1.jpg', caption: 'Lễ tốt nghiệp Đại học HUFLIT niên khóa 2022 - 2026' },
    { src: '/assets/anh-tot-nghiep-2.jpg', caption: 'Khoảnh khắc vinh danh Sinh viên tốt nghiệp Loại Giỏi' },
    { src: '/assets/anh-tot-nghiep-3.jpg', caption: 'Chụp hình lưu niệm cùng các Thầy Cô Khoa Công nghệ thông tin' },
    { src: '/assets/anh-tot-nghiep-4.jpg', caption: 'Gia đình và bạn bè chia sẻ niềm vui trong ngày lễ tốt nghiệp' },
    { src: '/assets/anh-tot-nghiep-5.png', caption: 'Tấm bằng Cử nhân Công nghệ thông tin loại Giỏi chính thức' }
  ];

  const awards = [
    { year: '2023', name: 'Học bổng Sinh viên Nỗ lực năm học 2022 - 2023' },
    { year: '2024', name: 'Vinh danh Sinh viên Giỏi năm học 2023 - 2024' },
    { year: '2025', name: 'Vinh danh Sinh viên Giỏi năm học 2024 - 2025' },
    { year: '2026', name: 'Vinh danh Sinh viên Tốt nghiệp Loại Giỏi năm 2026' }
  ];

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.section 
      id="education" 
      className="section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="section-header">
        <h2 className="section-title"><span>#02</span> Học vấn</h2>
        <span className="section-badge">Education</span>
      </div>

      <div className="edu-card">
        <div className="edu-header">
          <div className="edu-logo-wrapper" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
              <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
            </svg>
          </div>
          <div className="edu-info-box">
            <h3 className="edu-school">Trường Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)</h3>
            <p className="edu-degree">Bằng Cử nhân Công nghệ thông tin</p>
            <p className="edu-degree" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Chuyên ngành: Công nghệ phần mềm
            </p>
            <div className="edu-meta">
              <span className="tag-outline">Niên khóa: 2022 - 2026</span>
              <span 
                className="tag-solid"
                style={{ 
                  background: 'var(--color-teal-opacity-10)', 
                  borderColor: 'var(--color-teal-opacity-20)', 
                  color: 'var(--color-teal)' 
                }}
              >
                GPA: 3.58 / 4.0
              </span>
            </div>
          </div>
        </div>

        <div className="edu-awards-section">
          <h3 className="subsection-title">Giải thưởng & Vinh danh</h3>
          <motion.ul 
            className="awards-list"
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {awards.map((award, index) => (
              <motion.li 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span className="award-year">{award.year}</span>
                <span className="award-name">{award.name}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="slider-container" id="grad-slider">
        <h3 className="subsection-title">Hình ảnh tốt nghiệp</h3>
        <ImageSlider images={gradImages} />
      </div>
    </motion.section>
  );
};

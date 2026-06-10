import React from 'react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <motion.section 
      id="intro" 
      className="section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="section-header">
        <h2 className="section-title"><span>#01</span> Giới thiệu</h2>
        <span className="section-badge">Introduction</span>
      </div>

      <motion.blockquote 
        className="intro-quote"
        initial={{ borderLeftWidth: 0, opacity: 0 }}
        whileInView={{ borderLeftWidth: 4, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Xin chào! Tôi là Nguyễn Hữu An - Cử nhân Công nghệ thông tin mới tốt nghiệp chuyên ngành Công nghệ
        phần mềm tại trường Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT).
        Là một lập trình viên có kiến thức nền tảng về công nghệ .NET, tôi tập trung phát triển các hệ thống
        Backend dễ mở rộng và có khả năng bảo trì tốt vào các dự án thực tiễn. Tôi luôn sẵn sàng học hỏi,
        tiếp thu công nghệ mới và phát triển kỹ năng làm việc để trở thành một kỹ sư phần mềm chuyên nghiệp.
      </motion.blockquote>
    </motion.section>
  );
};

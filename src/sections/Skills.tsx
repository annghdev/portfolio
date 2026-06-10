import React from 'react';
import { motion } from 'framer-motion';

interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const Skills: React.FC = () => {
  const skillGroups: SkillGroup[] = [
    {
      title: 'Backend',
      description: 'Thành thạo trong việc xây dựng các hệ thống API có hiệu năng cao và khả năng mở rộng tốt bằng cách sử dụng framework ASP.NET Core. Đồng thời, tối ưu hóa quy trình phát triển phần mềm nhờ làm chủ bộ công cụ chẩn đoán lỗi chuyên sâu và tính năng Debug mạnh mẽ của Visual Studio.',
      skills: ['.NET 8+', 'ASP.NET Core', 'RESTful API', 'Entity Framework Core', 'Clean Architecture', 'xUnit', 'Visual Studio']
    },
    {
      title: 'Database',
      description: 'Có kinh nghiệm vững vàng trong việc thiết kế, truy vấn và tối ưu hóa hệ quản trị cơ sở dữ liệu Microsoft SQL Server thông qua công cụ SQL Server Management Studio (SSMS). Ngoài ra, có khả năng quản lý và thao tác linh hoạt với cơ sở dữ liệu PostgreSQL bằng cách sử dụng Azure Data Studio để phục vụ nhu cầu lưu trữ và xử lý dữ liệu phức tạp.',
      skills: ['SQL Server', 'PostgreSQL', 'SSMS', 'Azure Data Studio']
    },
    {
      title: 'Frontend',
      description: 'Có khả năng nghiên cứu và phát triển giao diện người dùng trực quan, tối ưu trải nghiệm sử dụng ở mức cơ bản thông qua việc thiết kế các trang động bằng công nghệ Razor View (trong mô hình MVC) cũng như xây dựng các ứng dụng web tương tác thời gian thực với Blazor Web App.',
      skills: ['HTML', 'CSS', 'JavaScript', 'Razor View', 'Blazor Web App']
    },
    {
      title: 'Công cụ khác',
      description: 'Làm chủ quy trình đóng gói ứng dụng bằng Docker để đảm bảo tính nhất quán giữa các môi trường phát triển và vận hành thực tế. Đồng thời, có kinh nghiệm cấu hình tên miền, bảo mật thông qua Cloudflare và tối ưu hóa thời gian triển khai ứng dụng thực tế một cách tự động, nhanh chóng nhờ công cụ Coolify.',
      skills: ['Docker', 'Coolify', 'Cloudflare', 'Git', 'GitHub', 'Jira', 'Postman']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section 
      id="skills" 
      className="section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="section-header">
        <h2 className="section-title"><span>#03</span> Kỹ năng</h2>
        <span className="section-badge">Skills</span>
      </div>

      <motion.div 
        className="tech-list-vertical"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillGroups.map((group, groupIndex) => (
          <motion.div 
            key={groupIndex}
            className="tech-group-card"
            variants={cardVariants}
          >
            <h4 className="tech-group-title">{group.title}</h4>
            
            {/* Technical tags placed above the description */}
            <div className="tags-flex">
              {group.skills.map((skill, skillIndex) => (
                <motion.span 
                  key={skillIndex}
                  className="tag-solid"
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <p className="tech-group-desc">{group.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

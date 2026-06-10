import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const sections = [
  { id: 'intro', label: 'Giới Thiệu' },
  { id: 'education', label: 'Học Vấn' },
  { id: 'skills', label: 'Kỹ Năng' },
  { id: 'experience', label: 'Kinh Nghiệm' },
  { id: 'projects', label: 'Dự Án Nổi Bật' }
];

function useCounter(to: number) {
  const [val, setVal] = useState(0);
  
  useEffect(() => {
    const start = performance.now();
    const dur = 600;
    let raf: number;
    
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * to));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  
  return val;
}

interface RightSidebarProps {
  activeId: string;
  onNavigate?: () => void;
}

export default function RightSidebar({ activeId, onNavigate }: RightSidebarProps) {
  // Normalize project active states to root projects section
  const currentActiveId = (activeId === 'project1' || activeId === 'project2') ? 'projects' : activeId;
  
  const activeIndex = Math.max(0, sections.findIndex((s) => s.id === currentActiveId));
  const counter = useCounter(activeIndex + 1);

  return (
    <aside className="right-sidebar" aria-label="Mục lục">
      <p className="toc-label">Trên trang này</p>
      <nav aria-label="Mục lục các phần">
        <ol className="toc-list">
          {sections.map((s, i) => {
            const isActive = currentActiveId === s.id;
            return (
              <motion.li
                key={s.id}
                className={`toc-item ${isActive ? 'toc-item--active' : ''}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: 'easeOut' }}
              >
                <a
                  href={`#${s.id}`}
                  className="toc-link"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={onNavigate}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="toc-indicator"
                      className="toc-indicator"
                      transition={{ type: 'spring', stiffness: 550, damping: 32, mass: 0.7 }}
                    />
                  ) : null}
                  <span className="toc-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="toc-text">{s.label}</span>
                </a>
              </motion.li>
            );
          })}
        </ol>
      </nav>

      <motion.div
        className="toc-progress"
        aria-hidden="true"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="toc-progress-label">Đang xem</p>
        <div className="toc-counter">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={counter}
              className="toc-counter-num"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {String(counter).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
          <span className="toc-counter-sep">/</span>
          <span className="toc-counter-total">{String(sections.length).padStart(2, '0')}</span>
        </div>
        <div className="toc-progress-track">
          <motion.div
            className="toc-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${((activeIndex + 1) / sections.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          />
        </div>
      </motion.div>
    </aside>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { CodeOutlined } from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './Projects.css';

const Projects: React.FC = () => {
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const projectsData = [
    {
      title: language === 'fa' ? 'هم‌بنیان‌گذار' : 'Co Founder',
      company: language === 'fa' ? 'لانگوجت' : 'Langujet',
      period: language === 'fa' ? 'دی ۱۴۰۱ - حال' : 'Jan 2023 - Present',
      duration: language === 'fa' ? '۲.۵+ سال' : '2.5+ years',
      location: language === 'fa' ? 'فرانسه' : 'France',
      type: 'part-time remote',
      description: language === 'fa' 
        ? 'هم‌بنیان‌گذار لانگوجت، پلتفرم AI-powered که دسترسی به آمادگی آزمون‌های زبان با کیفیت بالا را دموکراتیک می‌کند. ارائه شبیه‌سازی‌های رایگان و ارزیابی شده توسط متخصصان برای آزمون‌های IELTS، TOEFL، Duolingo، GRE و PTE.'
        : 'As Co-Founder of Langujet, I spearheaded the development of an AI-powered platform that democratizes access to high-quality language exam preparation. Recognizing the barriers posed by expensive and often subpar mock tests, we launched Langujet to offer free, expertly evaluated simulations for exams like IELTS, TOEFL, Duolingo, GRE, and PTE.',
      logo: null
    },
    {
      title: language === 'fa' ? 'مهندس نرم‌افزار' : 'Software Engineer',
      company: language === 'fa' ? 'بازی فرار از ماه' : 'Escaping Moon Game',
      period: language === 'fa' ? 'خرداد ۱۳۹۸ - دی ۱۳۹۸' : 'Jun 2019 - Dec 2019',
      duration: language === 'fa' ? '۶ ماه' : '6 months',
      location: language === 'fa' ? 'تهران، ایران' : 'Tehran, Iran',
      type: 'self employed',
      description: language === 'fa' 
        ? 'توسعه‌دهنده و خالق بازی ۲D arcade با Unity و C#. بازی چالش‌برانگیز هدایت ماه از میان میدان شهاب‌سنگ‌های آشفته با مکانیک‌های سریع و تصاویر مینیمالیستی فضایی. منتشر شده در کافه‌بازار با امتیاز ۴.۶ ستاره و بیش از ۱۰۰ دانلود.'
        : 'As the solo developer and creator of Escaping Moon, I designed, built, and published a 2D arcade game using Unity and C#. The game challenges players to guide the moon through a chaotic asteroid field, combining fast-paced mechanics with minimalist space-themed visuals. Released in early 2020 on CafeBazaar, it has earned a 4.6-star rating from user reviews and over 100 downloads.',
      logo: ASSETS.COMPANIES.ESCAPING_MOON
    }
  ];

  return (
    <section id="projects" className={`projects-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="projects-container">
        <motion.div
          className="projects-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="projects-header">
            <div className="projects-image-container">
              <div className="projects-icon">
                <CodeOutlined />
              </div>
            </div>
            <div className="projects-content">
              <h2 className="projects-title">{language === 'fa' ? 'پروژه‌ها' : 'Projects'}</h2>
            </div>
          </div>

          <div className="projects-list">
            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                className="project-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  ease: 'easeOut' 
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="company-icon">
                  {project.logo ? (
                    <img src={project.logo} alt={project.company} width="40" height="40" />
                  ) : (
                    <div className="default-icon">🚀</div>
                  )}
                </div>
                <div className="project-content">
                  <h3 className="project-title">
                    <span className="project-position-name">{project.title}</span>
                  </h3>
                  <div className="project-metadata">
                    <b className="company-name">{project.company}</b> - 
                    <span className="country-name">{project.location}</span> - 
                    <span className="job-type">{project.type}</span>
                    <span className="position-time">{project.duration}</span>
                  </div>
                  <div className="time">
                    <span className="position-date-range">{project.period}</span>
                  </div>
                  <div className="project-desc">
                    <p>{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

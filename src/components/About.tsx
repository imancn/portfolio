import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { ReadOutlined } from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './About.css';

const About: React.FC = () => {
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const educationData = [
    {
      degree: language === 'fa' ? 'کارشناسی مهندسی نرم‌افزار' : 'Bachelor of Computer Software Engineering',
      institution: language === 'fa' ? 'دانشگاه تهران' : 'University of Tehran',
      year: language === 'fa' ? '۱۳۹۷' : '2018',
      logo: ASSETS.COMPANIES.UNIVERSITY_TEHRAN
    }
  ];

  return (
    <section id="about" className={`about-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="about-container">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="about-header">
            <div className="about-image-container">
              <div className="about-icon">
                <ReadOutlined />
              </div>
            </div>
            <div className="about-content">
              <h2 className="about-title">{language === 'fa' ? 'تحصیلات' : 'Education'}</h2>
            </div>
          </div>

          <div className="education-list">
            {educationData.map((education, index) => (
              <motion.div
                key={index}
                className="education"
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
                  {education.logo ? (
                    <img src={education.logo} alt={education.institution} width="40" height="40" />
                  ) : (
                    <div className="default-icon">🎓</div>
                  )}
                </div>
                <div className="education-content">
                  <h3 className="title">{education.institution}</h3>
                  <div className="job-metadata">
                    <span className="company-name">{education.degree}</span>
                  </div>
                  <div className="time">
                    <span className="position-date-range">{education.year}</span>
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

export default About;
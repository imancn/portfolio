import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { 
  LineChartOutlined
} from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './Home.css';

const Home: React.FC = () => {
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const profileBadges = [
    {
      icon: <LineChartOutlined />,
      text: language === 'fa' ? 'مهندس نرم‌افزار' : 'Software Engineer',
      color: '#52c41a'
    }
  ];

  return (
    <section id="home" className={`home-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="home-container">
        <motion.div
          className="profile-card"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="profile-content">
            {/* Avatar Section */}
            <div className="avatar-section">
              <div className="avatar-container">
                <img 
                  src={ASSETS.PROFILE_IMAGE} 
                  alt="Iman Soltani Jahangirnia" 
                  className="profile-avatar"
                />
                <div className="avatar-ring"></div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="profile-info">
              <div className="profile-name">
                <span className="first-name">{language === 'fa' ? 'ایمان' : 'Iman'}</span>
                <span className="last-name">{language === 'fa' ? 'سلطانی جهانگیرنیا' : 'Soltani Jahangirnia'}</span>
              </div>
              
              <div className="profile-description">
                {language === 'fa' ? 'مهندس نرم‌افزار با ۶ سال تجربه، با تمرکز بر پردازش جریان‌های داده بزرگ، طراحی و توسعه APIها، نوشتن تست‌های واحد و مستندسازی' : 'Software Engineer with 6 years of experience, with a keen focus on processing large data streams, designing and developing APIs, writing unit tests and documentation'}
              </div>

              <div className="profile-badges">
                {profileBadges.map((badge, index) => (
                  <motion.div
                    key={index}
                    className="badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.3 + (index * 0.1),
                      ease: 'easeOut' 
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <span className="badge-icon" style={{ color: badge.color }}>
                      {badge.icon}
                    </span>
                    <span className="badge-text">{badge.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { 
  MailOutlined, 
  PhoneOutlined, 
  LinkedinOutlined,
  TwitterOutlined
} from '@ant-design/icons';
import './Contact.css';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const contactData = [
    {
      icon: <MailOutlined />,
      label: language === 'fa' ? 'ایمیل' : 'Email',
      value: 'iman.soltani.j@gmail.com',
      link: 'mailto:iman.soltani.j@gmail.com'
    },
    {
      icon: <PhoneOutlined />,
      label: language === 'fa' ? 'تلفن' : 'Phone',
      value: language === 'fa' ? '+۹۸ ۹۲۲ ۴۰۰ ۱۴۲۰' : '+98 922 400 1420',
      link: 'tel:+989224001420'
    },
    {
      icon: <LinkedinOutlined />,
      label: 'LinkedIn',
      value: language === 'fa' ? 'ایمان سلطانی جهانگیرنیا' : 'Iman Soltani Jahangirnia',
      link: 'https://www.linkedin.com/in/imansoltani/'
    },
    {
      icon: <TwitterOutlined />,
      label: 'Website',
      value: 'imansoltanij.ir',
      link: 'https://imansoltanij.ir/'
    }
  ];

  return (
    <section id="contact" className={`contact-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="contact-container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="contact-header">
            <div className="contact-image-container">
              <div className="contact-icon">
                <MailOutlined />
              </div>
            </div>
            <div className="contact-content">
              <h2 className="contact-title">{t('contact.title')}</h2>
            </div>
          </div>

          <div className="contact-grid">
            {contactData.map((contact, index) => (
              <motion.div
                key={index}
                className="contact-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: 'easeOut' 
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="contact-icon-wrapper">
                  <span className="contact-item-icon">{contact.icon}</span>
                </div>
                <div className="contact-info">
                  <span className="contact-label">{contact.label}</span>
                  {contact.link ? (
                    <a 
                      href={contact.link} 
                      className="contact-value contact-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <span className="contact-value">{contact.value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
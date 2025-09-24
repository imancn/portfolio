import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { CodeOutlined } from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './Resume.css';

const Resume: React.FC = () => {
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const experienceData = [
    {
      title: language === 'fa' ? 'مهندس داده' : 'Data Engineer',
      company: language === 'fa' ? 'اینوکس' : 'Invex',
      period: language === 'fa' ? 'اردیبهشت ۱۴۰۴ - حال' : 'May 2025 - Present',
      duration: language === 'fa' ? '۴ ماه' : '4 months',
      location: language === 'fa' ? 'تهران، ایران' : 'Tehran, Iran',
      type: 'full-time',
      description: language === 'fa' 
        ? 'ساخت یک PostgreSQL مرکزی read-only از طریق logical replication برای visualization Metabase real-time بدون ابزارهای خارجی. ساخت production Data Warehouse Stack برای real-time CDC از PostgreSQL به ClickHouse، فعال‌سازی analytics یکپارچه.'
        : 'Built a central read-only PostgreSQL via logical replication for real-time Metabase visualization without external tools. Built production Data Warehouse Stack for real-time CDC from PostgreSQL to ClickHouse, enabling unified analytics.',
      logo: null
    },
    {
      title: language === 'fa' ? 'مهندس نرم‌افزار' : 'Software Engineer',
      company: language === 'fa' ? 'دیجی‌کالا' : 'Digikala',
      period: language === 'fa' ? 'تیر ۱۴۰۲ - اردیبهشت ۱۴۰۴' : 'Jul 2023 - May 2025',
      duration: language === 'fa' ? '۱.۵+ سال' : '1.5+ years',
      location: language === 'fa' ? 'تهران، ایران' : 'Tehran, Iran',
      type: 'full-time',
      description: language === 'fa' 
        ? 'رهبری تیم ۳ نفره برای معماری و تحویل سرویس Spring Boot قبل از مهلت، کمی‌سازی عملکرد برای ۶۰۰۰+ کارمند انبار، شناسایی bottlenecks و فعال‌سازی alerts در کانال‌های عملیاتی. پیاده‌سازی real-time tracker برای ۳۴۰K+ آیتم محصول روزانه در انتظار تخصیص قفسه.'
        : 'Led a team of 3 to architect and deliver a Spring Boot service ahead of deadline, quantifying performance for 6,000+ warehouse staff, identifying bottlenecks, and triggering alerts across operational channels. Implemented a real-time tracker overseeing 340K+ daily product items awaiting shelf allocation.',
      logo: null
    },
    {
      title: language === 'fa' ? 'مهندس نرم‌افزار' : 'Software Engineer',
      company: language === 'fa' ? 'تپسل' : 'Tapsell',
      period: language === 'fa' ? 'فروردین ۱۴۰۰ - تیر ۱۴۰۲' : 'Apr 2021 - Jul 2023',
      duration: language === 'fa' ? '۲+ سال' : '2+ years',
      location: language === 'fa' ? 'ایران' : 'Iran',
      type: 'full-time',
      description: language === 'fa' 
        ? 'توسعه سرویس‌های یکپارچه‌سازی OpenRTB DSP CafeBazaar Discovery Ad مانند Gateway، EventStash برای هدایت event streams از ۶۰M+ کاربر به Kafka topics و تقطیر ۷۰۰M+ رویداد روزانه، ترکیب signals و آرشیو analytics.'
        : 'Developed the CafeBazaar Discovery Ad OpenRTB DSP integration services such as Gateway, EventStash to funnel event streams from 60M+ users into Kafka topics and to distill 700M+ daily events, synthesize signals, and archive analytics.',
      logo: ASSETS.COMPANIES.TAPSELL
    },
    {
      title: language === 'fa' ? 'توسعه‌دهنده بک‌اند' : 'Backend Developer',
      company: language === 'fa' ? 'بانک گردشگری' : 'Tourism Bank',
      period: language === 'fa' ? 'دی ۱۳۹۸ - فروردین ۱۴۰۰' : 'Jan 2020 - Apr 2021',
      duration: language === 'fa' ? '۱+ سال' : '1+ years',
      location: language === 'fa' ? 'ایران' : 'Iran',
      type: 'full-time',
      description: language === 'fa' 
        ? 'انتشار و نگهداری ۱۶ API در \'User Service\' برای پشتیبانی از مدیریت کاربر در اکوسیستم SOA توزیع‌شده، با مستندسازی کامل برای اطمینان از یکپارچه‌سازی داخلی بی‌نقص. افزایش عملکرد API تا ۹۹٪ سریع‌تر، تأیید شده از طریق Apache JMeter load testing.'
        : 'Published and maintained 16 APIs in the \'User Service\' to support user management in a distributed SOA ecosystem, with thorough documentation to ensure seamless internal integration. Boosted API performance with up to 99% faster response times, validated via Apache JMeter load testing.',
      logo: ASSETS.COMPANIES.TOURISM_BANK
    },
  ];

  return (
    <section id="resume" className={`resume-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="resume-container">
        <motion.div
          className="resume-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="resume-header">
            <div className="resume-image-container">
              <div className="resume-icon">
                <CodeOutlined />
              </div>
            </div>
            <div className="resume-content">
              <h2 className="resume-title">{language === 'fa' ? 'تجربیات' : 'Experiences'}</h2>
            </div>
          </div>

          <div className="experiences-list">
            {experienceData.map((experience, index) => (
              <motion.div
                key={index}
                className="work-experience"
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
                  {experience.logo ? (
                    <img src={experience.logo} alt={experience.company} width="40" height="40" />
                  ) : (
                    <div className="default-icon">🏢</div>
                  )}
                </div>
                <div className="job-content">
                  <h3 className="job-title">
                    <span className="job-position-name">{experience.title}</span>
                  </h3>
                  <div className="job-metadata">
                    <b className="company-name">{experience.company}</b> - 
                    <span className="country-name">{experience.location}</span> - 
                    <span className="job-type">{experience.type}</span>
                    <span className="position-time">{experience.duration}</span>
                  </div>
                  <div className="time">
                    <span className="position-date-range">{experience.period}</span>
                  </div>
                  <div className="job-desc">
                    <p>{experience.description}</p>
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

export default Resume;
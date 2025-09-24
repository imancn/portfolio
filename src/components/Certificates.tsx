import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { TrophyOutlined } from '@ant-design/icons';
import './Certificates.css';

const Certificates: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { isDarkMode } = useTheme();

  const mainSkillsData = [
    {
      title: language === 'fa' ? 'Java' : 'Java',
      experience: language === 'fa' ? '۶+ سال' : '6+ Years'
    },
    {
      title: language === 'fa' ? 'MySQL' : 'MySQL',
      experience: language === 'fa' ? '۵+ سال' : '5+ Years'
    },
    {
      title: language === 'fa' ? 'Spring Boot' : 'Spring Boot',
      experience: language === 'fa' ? '۵+ سال' : '5+ Years'
    },
    {
      title: language === 'fa' ? 'Kotlin' : 'Kotlin',
      experience: language === 'fa' ? '۴+ سال' : '4+ Years'
    },
    {
      title: language === 'fa' ? 'Apache Kafka' : 'Apache Kafka',
      experience: language === 'fa' ? '۴+ سال' : '4+ Years'
    },
    {
      title: language === 'fa' ? 'Elastic Stack (ELK)' : 'Elastic Stack (ELK)',
      experience: language === 'fa' ? '۴+ سال' : '4+ Years'
    }
  ];

  const otherSkillsData = [
    'Microservices', 'SOA', 'Monolithic', 'OOP', 'Data Structures', 'Algorithms',
    'Design Patterns', 'Reactive Programming', 'Stream Processing', 'AAA', 'TDD',
    'PHP', 'PostgreSQL', 'ClickHouse', 'MongoDB', 'Cassandra', 'Elasticsearch',
    'Kibana', 'Min.io', 'Kafka Streams', 'Apache Flink', 'Kafka Connect',
    'Debezium', 'CDC', 'Sink', 'JMeter', 'Grafana', 'Prometheus', 'JWT',
    'HTTP', 'gRpc', 'Protobuf', 'Docker', 'Git', 'Swagger'
  ];

  return (
    <section id="certificates" className={`certificates-section ${isDarkMode ? 'dark' : ''}`}>
      <div className="certificates-container">
        <motion.div
          className="certificates-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="certificates-header">
            <div className="certificates-image-container">
              <div className="certificates-icon">
                <TrophyOutlined />
              </div>
            </div>
            <div className="certificates-content">
              <h2 className="certificates-title">{t('certificates.title')}</h2>
            </div>
          </div>

          <div className="skills-container">
            <section className="skills-list">
              <div className="skills-list-wrapper">
                <h2 className="section-title">{language === 'fa' ? 'مهارت‌ها' : 'Skills'}</h2>
                <ul className="skills-list">
                  {mainSkillsData.map((skill, index) => (
                    <motion.li
                      key={index}
                      className="skill"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: index * 0.1,
                        ease: 'easeOut' 
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.05,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <div className="skill-name">{skill.title}</div>
                      <div className="skill-years">{skill.experience}</div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="skills-list">
              <div className="skills-list-wrapper">
                <h2 className="section-title">{language === 'fa' ? 'سایر مهارت‌ها' : 'Other Skills'}</h2>
                <ul className="other-skills">
                  {otherSkillsData.map((skill, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.05,
                        ease: 'easeOut' 
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.1,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
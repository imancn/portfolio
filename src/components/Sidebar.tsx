import React from 'react';
import { Button, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { 
  HomeOutlined, 
  UserOutlined, 
  FileTextOutlined, 
  CodeOutlined,
  TrophyOutlined, 
  MailOutlined,
  SunOutlined,
  MoonOutlined
} from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './Sidebar.css';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate }) => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const { isDarkMode, toggleTheme } = useTheme();

  const menuItems = [
    { id: 'home', icon: <HomeOutlined />, label: t('navigation.intro') },
    { id: 'resume', icon: <FileTextOutlined />, label: t('navigation.resume') },
    { id: 'about', icon: <UserOutlined />, label: t('navigation.educational') },
    { id: 'projects', icon: <CodeOutlined />, label: t('navigation.projects') },
    { id: 'certificates', icon: <TrophyOutlined />, label: t('navigation.certificates') },
    { id: 'contact', icon: <MailOutlined />, label: t('navigation.contact') },
  ];

  return (
    <aside className={`sidebar ${isDarkMode ? 'dark' : ''}`}>
      <div className="sidebar-content">
        {/* Logo Section */}
        <div className="logo-section">
          <h1 className="brand-name">{language === 'fa' ? 'ایمان سلطانی جهانگیرنیا' : 'Iman Soltani Jahangirnia'}</h1>
        </div>

        {/* Navigation Menu */}
        <nav className="navigation">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div className="sidebar-controls">
          <div className="theme-control">
            <Button
              type={isDarkMode ? 'primary' : 'default'}
              onClick={toggleTheme}
              icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
              className="theme-btn"
            >
              {isDarkMode ? t('buttons.light') : t('buttons.dark')}
            </Button>
          </div>
          
          <div className="language-control">
            <Space>
              <Button
                type={language === 'fa' ? 'primary' : 'default'}
                onClick={() => setLanguage('fa')}
                className="lang-btn"
              >
                <img src={ASSETS.IRAN_FLAG} alt="Persian" />
              </Button>
              <Button
                type={language === 'en' ? 'primary' : 'default'}
                onClick={() => setLanguage('en')}
                className="lang-btn"
              >
                <img src={ASSETS.US_FLAG} alt="English" />
              </Button>
            </Space>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
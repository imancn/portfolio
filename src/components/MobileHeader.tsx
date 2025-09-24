import React from 'react';
import { Button, Drawer, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';
import { 
  MenuOutlined,
  HomeOutlined, 
  UserOutlined, 
  FileTextOutlined, 
  CodeOutlined,
  TrophyOutlined, 
  MailOutlined,
  SunOutlined,
  MoonOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { ASSETS } from '../utils/assets';
import './MobileHeader.css';

interface MobileHeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ 
  activeSection, 
  onNavigate, 
  sidebarOpen, 
  setSidebarOpen 
}) => {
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
    <>
      <header className="mobile-header">
        <div className="mobile-header-content">
          <div className="mobile-logo">
            <h1>{language === 'fa' ? 'ایمان سلطانی جهانگیرنیا' : 'Iman Soltani Jahangirnia'}</h1>
          </div>
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setSidebarOpen(true)}
            className="mobile-menu-btn"
          />
        </div>
      </header>

      <Drawer
        title={
          <div className="drawer-header">
            <h2>{language === 'fa' ? 'ایمان سلطانی جهانگیرنیا' : 'Iman Soltani Jahangirnia'}</h2>
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => setSidebarOpen(false)}
            />
          </div>
        }
        placement="right"
        onClose={() => setSidebarOpen(false)}
        open={sidebarOpen}
        className="mobile-drawer"
        width={280}
      >
        <div className="mobile-navigation">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="mobile-nav-icon">{item.icon}</span>
              <span className="mobile-nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mobile-controls">
          <div className="mobile-theme-control">
            <Button
              type={isDarkMode ? 'primary' : 'default'}
              onClick={toggleTheme}
              icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
              className="mobile-theme-btn"
            >
              {isDarkMode ? t('buttons.light') : t('buttons.dark')}
            </Button>
          </div>
          
          <div className="mobile-language-control">
            <Space>
              <Button
                type={language === 'fa' ? 'primary' : 'default'}
                onClick={() => setLanguage('fa')}
                className="mobile-lang-btn"
              >
                <img src={ASSETS.IRAN_FLAG} alt="Persian" />
              </Button>
              <Button
                type={language === 'en' ? 'primary' : 'default'}
                onClick={() => setLanguage('en')}
                className="mobile-lang-btn"
              >
                <img src={ASSETS.US_FLAG} alt="English" />
              </Button>
            </Space>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default MobileHeader;

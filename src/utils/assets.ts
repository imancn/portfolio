// Import assets from src folder - Vite will process these properly
import iranFlag from '../assets/img/iran.png';
import usFlag from '../assets/img/us.png';
import profileImage from '../assets/img/portfolio/iman-profile.jpg';
import tapsellLogo from '../assets/img/companies/tapsell.png';
import tourismBankLogo from '../assets/img/companies/tourism-bank.png';
import universityTehranLogo from '../assets/img/companies/university-tehran.jpeg';
import escapingMoonLogo from '../assets/img/companies/escaping-moon.webp';

/**
 * Predefined asset paths for commonly used assets
 * Using Vite's asset import system for proper bundling
 */
export const ASSETS = {
  // Language flags
  IRAN_FLAG: iranFlag,
  US_FLAG: usFlag,
  
  // Profile images
  PROFILE_IMAGE: profileImage,
  
  // Company logos
  COMPANIES: {
    TAPSELL: tapsellLogo,
    TOURISM_BANK: tourismBankLogo,
    UNIVERSITY_TEHRAN: universityTehranLogo,
    ESCAPING_MOON: escapingMoonLogo,
  }
} as const;
// frontend/src/components/layout/SEO.jsx
// ============================================
// COMPONENTE SEO
// ============================================
// Maneja los meta tags para SEO usando react-helmet-async

import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SEO = ({ title, description, keywords, image }) => {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  
  // Datos por defecto desde site_config de la BD
  const siteConfig = {
    siteName: 'Codesoft',
    siteSlogan: 'Ideas que inspiran, tecnología que transforma',
    defaultDescription: 'Codesoft - Soluciones de desarrollo de software, consultoría TI, ciberseguridad y más.',
    defaultKeywords: 'desarrollo software, consultoria TI, ciberseguridad, bases de datos, cloud computing',
    siteUrl: 'https://codesoft.com',
    defaultImage: '/logo-codesoft.png'
  };

  const pageTitle = title 
    ? `${title} | ${siteConfig.siteName}` 
    : `${siteConfig.siteName} - ${siteConfig.siteSlogan}`;
  
  const pageDescription = description || siteConfig.defaultDescription;
  const pageKeywords = keywords || siteConfig.defaultKeywords;
  const pageImage = image || siteConfig.defaultImage;
  const currentUrl = `${siteConfig.siteUrl}${location.pathname}`;

  return (
    <Helmet>
      {/* Título de la página */}
      <title>{pageTitle}</title>
      
      {/* Meta tags básicos */}
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="author" content="Codesoft Team" />
      <link rel="canonical" href={currentUrl} />
      <html lang={i18n.language} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:site_name" content={siteConfig.siteName} />
      <meta property="og:locale" content={i18n.language === 'es' ? 'es_MX' : i18n.language} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
      <meta name="twitter:site" content="@codesoft_tech" />
      
      {/* Otros meta tags */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="theme-color" content="#3182CE" />
    </Helmet>
  );
};

export default SEO;
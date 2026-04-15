import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiGlobe, FiChevronDown } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { 
      code: 'es', 
      name: t('common.spanish'), 
      flag: '🇪🇸',
      nativeName: 'Español'
    },
    { 
      code: 'en', 
      name: t('common.english'), 
      flag: '🇺🇸',
      nativeName: 'English'
    },
    { 
      code: 'pt', 
      name: t('common.portuguese'), 
      flag: '🇧🇷',
      nativeName: 'Português'
    }
  ]

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0]

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    setIsOpen(false)
    
    // También actualizar el atributo lang del HTML
    document.documentElement.lang = lng
    
    // Guardar preferencia en localStorage
    localStorage.setItem('codesoft_language', lng)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
        aria-label={t('common.language')}
        aria-expanded={isOpen}
      >
        <FiGlobe className="w-5 h-5 text-gray-400" />
        <span className="hidden sm:inline text-sm font-medium text-gray-300">
          {currentLanguage.code.toUpperCase()}
        </span>
        <span className="inline sm:hidden text-sm font-medium text-gray-300">
          {currentLanguage.flag}
        </span>
        <FiChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-56 bg-gray-900 rounded-xl shadow-lg border border-gray-700 py-2 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-2 border-b border-gray-800">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                {t('common.language')}
              </span>
            </div>
            
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => changeLanguage(language.code)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800 transition-colors duration-200 ${
                  currentLanguage.code === language.code 
                    ? 'bg-primary-50 text-primary-600' 
                    : 'text-gray-300'
                }`}
                lang={language.code}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl" role="img" aria-label={language.name}>
                    {language.flag}
                  </span>
                  <div className="text-left">
                    <div className="font-medium">{language.nativeName}</div>
                    <div className="text-xs text-gray-500">
                      {language.name}
                    </div>
                  </div>
                </div>
                
                {currentLanguage.code === language.code && (
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                )}
              </button>
            ))}
            
            <div className="px-4 py-3 border-t border-gray-800">
              <div className="text-xs text-gray-500">
                {t('common.language')}: {currentLanguage.nativeName}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguageSwitcher

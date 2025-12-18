import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation('common');
  const router = useRouter();
  const { locale, locales, asPath } = router;

  const changeLanguage = (newLocale) => {
    router.push(asPath, asPath, { locale: newLocale });
  };

  const navItems = [
    { href: '#inicio', label: t('nav.home') },
    { href: '#nosotros', label: t('nav.about') },
    { href: '#servicios', label: t('nav.services') },
    //{ href: '#blog', label: t('nav.blog') },
    { href: '/trabajos', label: t('nav.jobs'), isLink: true },
  ];

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <h1 className="text-2xl font-bold">
              <span className="text-tiza-green">Tiza</span>
              <span className="text-tiza-blue"> Data Consulting</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.isLink ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-tiza-blue hover:text-tiza-green transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-tiza-blue hover:text-tiza-green transition-colors font-medium"
                >
                  {item.label}
                </a>
              )
            )}

            {/* Language Selector - Desktop */}
            <div className="flex items-center gap-1 border-l border-gray-200 pl-6">
              {locales?.map((loc) => (
                <button
                  key={loc}
                  onClick={() => changeLanguage(loc)}
                  className={`px-2 py-1 rounded text-sm font-medium transition-all ${
                    locale === loc
                      ? 'bg-tiza-blue text-white'
                      : 'text-gray-500 hover:text-tiza-blue'
                  }`}
                >
                  {loc.toUpperCase()}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#contacto"
              className="bg-tiza-green text-tiza-blue px-5 py-2.5 rounded-full font-semibold hover:bg-opacity-80 transition-all hover:shadow-lg"
            >
              {t('nav.contact')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Language Selector - Mobile */}
            <div className="flex items-center gap-1">
              {locales?.map((loc) => (
                <button
                  key={loc}
                  onClick={() => changeLanguage(loc)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    locale === loc
                      ? 'bg-tiza-blue text-white'
                      : 'text-gray-500'
                  }`}
                >
                  {loc.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-tiza-blue hover:text-tiza-green p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-2 pt-2 pb-4 space-y-1 border-t border-gray-100">
            {navItems.map((item) =>
              item.isLink ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-3 text-tiza-blue hover:text-tiza-green hover:bg-tiza-gray rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-3 text-tiza-blue hover:text-tiza-green hover:bg-tiza-gray rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="#contacto"
              className="block px-3 py-3 mt-2 bg-tiza-green text-tiza-blue rounded-lg font-semibold text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

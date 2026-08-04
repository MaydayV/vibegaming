import { useState, useEffect } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import LanguageSwitch from './LanguageSwitch';

export default function Navbar() {
    const t = useTranslations('nav');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll for shadow depth effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check initial state
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const shadowClass = isScrolled
        ? 'shadow-[0_8px_30px_rgba(0,245,255,0.15),0_4px_15px_rgba(255,43,214,0.1)]'
        : 'shadow-[0_4px_15px_rgba(0,245,255,0.08)]';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 transition-shadow duration-300 ${shadowClass}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0">
                        <span className="text-xl font-bold font-mono tracking-tighter text-neon-cyan neon-text-glow">
                            VibeGam.ing
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <NavLink href="/">{t('home')}</NavLink>
                            <NavLink href="/games">{t('games')}</NavLink>
                            <NavLink href="/about">{t('about')}</NavLink>
                        </div>
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center space-x-4">
                        <LanguageSwitch />
                        <Link
                            href="https://github.com/MaydayV/vibegaming"
                            target="_blank"
                            className="hidden md:inline-flex items-center px-4 py-1.5 border border-neon-pink/50 text-neon-pink rounded text-sm font-medium hover:bg-neon-pink/10 hover:shadow-[0_0_10px_rgba(255,43,214,0.3)] transition-all"
                        >
                            {t('submit')}
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-colors"
                            aria-label="Toggle menu"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                // X icon
                                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                // Hamburger icon
                                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="px-4 pt-2 pb-4 space-y-2 glass-panel border-t border-white/5">
                    <MobileNavLink href="/" onClick={() => setIsMenuOpen(false)}>
                        {t('home')}
                    </MobileNavLink>
                    <MobileNavLink href="/games" onClick={() => setIsMenuOpen(false)}>
                        {t('games')}
                    </MobileNavLink>
                    <MobileNavLink href="/about" onClick={() => setIsMenuOpen(false)}>
                        {t('about')}
                    </MobileNavLink>
                    <MobileNavLink
                        href="https://github.com/MaydayV/vibegaming"
                        external
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {t('submit')}
                    </MobileNavLink>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="text-gray-300 hover:text-neon-cyan hover:drop-shadow-[0_0_5px_rgba(0,245,255,0.5)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
        >
            {children}
        </Link>
    );
}

interface MobileNavLinkProps {
    href: string;
    children: React.ReactNode;
    onClick: () => void;
    external?: boolean;
}

function MobileNavLink({ href, children, onClick, external }: MobileNavLinkProps) {
    const baseClass = "block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-colors";
    const glowClass = "hover:shadow-[0_0_8px_rgba(0,245,255,0.3)]";

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClick}
                className={`${baseClass} ${glowClass}`}
            >
                {children}
            </a>
        );
    }

    return (
        <Link
            href={href}
            onClick={onClick}
            className={`${baseClass} ${glowClass}`}
        >
            {children}
        </Link>
    );
}

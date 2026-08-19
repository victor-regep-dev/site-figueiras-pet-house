import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/figueiras-house-pet-logo.png';
import { Button } from './Button';
import { OpeningStatus } from './OpeningStatus';
import './FloatingHeader.css';

export function FloatingHeader({ onNavigate }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            // Blur backdrop handler
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            // Scroll progress indicator
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight}`;
            setScrollProgress(Number(scroll));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        if (!isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    const navLinks = [
        { label: 'Início', id: 'inicio' },
        { label: 'Sobre', id: 'sobre' },
        { label: 'Serviços', id: 'servicos' },
        { label: 'Agendamento', id: 'agendamento' },
        { label: 'FAQ', id: 'faq' },
        { label: 'Contato', id: 'contato' },
    ];

    return (
        <>
            <header className={`floating-header ${isScrolled ? 'scrolled glass' : ''}`}>
                <div className="scroll-progress-container">
                    <div
                        className="scroll-progress-bar"
                        style={{ transform: `scaleX(${scrollProgress})` }}
                    />
                </div>

                <div className="mobile-only mobile-status-bar">
                    <OpeningStatus />
                </div>

                <div className="container header-container">
                    <button onClick={() => onNavigate('inicio')} className="logo-container" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                        <img src={logo} alt="Figueira's House Pet Logo" className="logo" />
                    </button>

                    <nav className="desktop-nav">
                        <ul className="nav-list">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <button 
                                        onClick={() => onNavigate(link.id)} 
                                        className="nav-link"
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 'inherit', fontFamily: 'inherit' }}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="header-actions">
                        <div className="desktop-only status-wrapper-desktop">
                            <OpeningStatus />
                        </div>
                        <Button variant="primary" size="md" className="btn-agendar desktop-only" onClick={() => onNavigate('agendamento')}>
                            <span className="badge-animado">✓ Vagas hoje</span>
                            AGENDAR AGORA →
                        </Button>

                        <button
                            className="mobile-menu-btn"
                            onClick={toggleMobileMenu}
                            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Drawer */}
            <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMobileMenu}>
                <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
                    <div className="drawer-header">
                        <img src={logo} alt="Figueira's House Pet Logo" className="drawer-logo" />
                        <button className="close-drawer-btn" onClick={toggleMobileMenu}>
                            <X size={28} />
                        </button>
                    </div>

                    <nav className="mobile-nav">
                        <ul className="mobile-nav-list">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <button 
                                        className="mobile-nav-link" 
                                        onClick={() => {
                                            toggleMobileMenu();
                                            onNavigate(link.id);
                                        }}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', fontSize: 'inherit', fontFamily: 'inherit' }}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="drawer-footer">
                        <Button variant="primary" fullWidth onClick={() => {
                            toggleMobileMenu();
                            onNavigate('agendamento');
                        }}>
                            AGENDAR AGORA →
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

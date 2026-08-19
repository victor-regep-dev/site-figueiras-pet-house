import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { OpeningStatus } from './OpeningStatus';
import logoBranco from '../assets/figueiras-house-pet-logo.png'; // Ideal seria a versão branca, vou usar um filtro CSS caso não seja branca
import './Footer.css';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer-premium">
            {/* Ondas SVG do topo do footer */}
            <div className="wave-divider top" style={{ top: '-49px', transform: 'rotate(0deg)' }}>
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C75.29,32.48,142.16,77.34,220.89,86.1,254.91,89.92,289.44,79.54,321.39,56.44Z" fill="var(--color-gray-900)"></path>
                </svg>
            </div>

            <div className="container footer-container">
                {/* Coluna 1: Marca e Redes */}
                <div className="footer-col col-brand">
                    <div className="footer-logo-wrapper">
                        <img src={logoBranco} alt="Figueiras House Pet Logo" className="footer-logo" />
                    </div>
                    <p className="tagline">Muito mais que um pet shop. Um lar para o seu melhor amigo.</p>
                    <div className="social-links">
                        <a href="https://instagram.com/figueirahousepet" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <Instagram />
                        </a>
                    </div>
                </div>

                {/* Coluna 2: Links Rápidos */}
                <div className="footer-col">
                    <h4 className="footer-title">Links Rápidos</h4>
                    <ul className="footer-links">
                        <li><a href="#inicio">Início</a></li>
                        <li><a href="#sobre">Nossa História</a></li>
                        <li><a href="#galeria">Galeria de Pets</a></li>
                        <li><a href="#depoimentos">Depoimentos</a></li>
                        <li><a href="#faq">Dúvidas Frequentes</a></li>
                    </ul>
                </div>

                {/* Coluna 3: Serviços */}
                <div className="footer-col">
                    <h4 className="footer-title">Nossos Serviços</h4>
                    <ul className="footer-links">
                        <li><a href="#servicos">Banho e Tosa</a></li>
                        <li><a href="#servicos">Tosa Higiênica</a></li>
                        <li><a href="#servicos">Banho de Ozônio</a></li>
                        <li><a href="#servicos">Atendimento Clínico</a></li>
                        <li><a href="#servicos">Hotel e Creche Pet</a></li>
                        <li><a href="#servicos">Taxi Dog</a></li>
                    </ul>
                </div>

                {/* Coluna 4: Contato */}
                <div className="footer-col">
                    <h4 className="footer-title">Contato e Localização</h4>
                    <ul className="footer-contact">
                        <li>
                            <MapPin size={20} className="icon-gold" />
                            <span>Rua das Figueiras, 1556 - Bairro Campestre, Santo André - SP</span>
                        </li>
                        <li>
                            <Phone size={20} className="icon-gold" />
                            <span>(11) 95556-2405</span>
                        </li>
                        <li>
                            <Mail size={20} className="icon-gold" />
                            <span>contato@figueirahousepet.com.br</span>
                        </li>
                        <li>
                            <Clock size={20} className="icon-gold" />
                            <div className="hours">
                                <p>Seg a Sex: 07h30 às 19h</p>
                                <p>Sáb: 08h às 16h</p>
                                <OpeningStatus />
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container flex-col items-center justify-center">
                    <p className="copyright">
                        © {currentYear} Figueiras House Pet · Todos os direitos reservados · CNPJ: 39.283.431/0001-48
                    </p>
                    <p className="made-with-love">
                        🐾 Feito com amor para os pets de Santo André 🐾
                    </p>
                </div>
            </div>
        </footer>
    );
}

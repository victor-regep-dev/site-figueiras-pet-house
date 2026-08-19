import { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Calendar, ChevronDown, Award, Star, Clock, Trophy } from 'lucide-react';
import petBackground from '../assets/petz-01.jpg'; // Imagem de fundo emocional
import './Hero.css';

export function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const scrollToServices = () => {
        document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToAgendamento = () => {
        document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="inicio" className="hero-section">
            {/* Background & Overlays */}
            <div
                className="hero-background"
                style={{ backgroundImage: `url(${petBackground})` }}
            ></div>
            <div className="hero-gradient-overlay"></div>

            {/* Golden Particles (CSS animation) */}
            <div className="particles-container">
                {[...Array(15)].map((_, i) => (
                    <div key={i} className={`particle particle-${i}`}></div>
                ))}
            </div>

            {/* Floating Paws SVG */}
            <div className="paws-container">
                {[...Array(6)].map((_, i) => (
                    <svg key={i} className={`paw-svg animate-float paw-${i}`} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.9961 8.24354C13.6264 8.24354 14.9482 6.55169 14.9482 4.46467C14.9482 2.37764 13.6264 0.685791 11.9961 0.685791C10.3658 0.685791 9.04395 2.37764 9.04395 4.46467C9.04395 6.55169 10.3658 8.24354 11.9961 8.24354Z" />
                        <path d="M19.3308 12.0366C18.9863 12.3364 18.5714 12.4842 18.1506 12.4842C17.027 12.4842 15.9686 11.5843 15.6599 10.2246C15.222 8.30396 16.3268 6.52985 18.1259 6.26477C18.535 6.20459 18.9482 6.30454 19.3005 6.54921C20.6548 7.48937 21.0567 9.48956 20.2017 10.9634C19.9701 11.3639 19.6738 11.7381 19.3308 12.0366Z" />
                        <path d="M4.66487 12.0366C4.99656 11.751 5.28189 11.3934 5.50393 11.0069C6.35345 9.53982 5.96025 7.55018 4.61514 6.59966C4.26559 6.35086 3.85501 6.24838 3.44857 6.307C1.65064 6.56832 0.540186 8.32915 0.970597 10.2443C1.27552 11.5979 2.32917 12.4925 3.44747 12.4925C3.86591 12.4925 4.27961 12.346 4.66487 12.0366Z" />
                        <path d="M8.28682 12.0298C8.51343 12.4173 8.80287 12.7667 9.14152 13.061C10.0381 13.8409 11.0827 14.1679 11.9693 14.1679C12.8795 14.1679 13.9456 13.8276 14.854 13.0315C15.1953 12.7314 15.4871 12.3768 15.7153 11.9839C16.92 9.873 19.6845 10.8408 19.2319 13.1906C18.6734 16.0903 16.1411 20.6698 12.4334 23.0118C12.28 23.1091 12.1157 23.1672 11.9566 23.1755C11.83 23.1813 11.6961 23.1388 11.5714 23.0601C7.88647 20.7358 5.34758 16.1601 4.77097 13.2386C4.30231 10.8587 7.07095 9.89728 8.28682 12.0298Z" />
                    </svg>
                ))}
            </div>

            <div className="container hero-content-wrapper">
                <div className="hero-content">
                    <h1 className={`hero-title ${mounted ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '400ms' }}>
                        Cuidando do seu pet com <span className="text-highlight">amor, carinho e confiança</span>
                    </h1>

                    <p className={`hero-subtitle ${mounted ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '600ms' }}>
                        Banho, tosa, consultas veterinárias e cuidados especiais para que seu melhor amigo tenha sempre saúde, beleza e bem-estar. Em Santo André, desde 2020.
                    </p>

                    <div className={`hero-ctas ${mounted ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '800ms' }}>
                        <Button variant="primary" size="lg" onClick={scrollToAgendamento} className="btn-agendar-hero">
                            <Calendar size={20} />
                            Agendar Atendimento
                        </Button>
                        <Button variant="outline" size="lg" onClick={scrollToServices} className="btn-services-hero">
                            Conheça nossos serviços
                        </Button>
                    </div>
                </div>

                {/* Floating Glassmorphism Cards */}
                <div className="hero-cards-container">
                    <div className={`glass-card-pop card-1 ${mounted ? 'pop-in' : ''}`} style={{ animationDelay: '1000ms' }}>
                        <div className="card-icon-wrapper"><Award size={20} className="icon-gold" /></div>
                        <div>
                            <p className="card-title">+5 Anos de experiência</p>
                            <p className="card-subtitle">Cuidando com amor</p>
                        </div>
                    </div>

                    <div className={`glass-card-pop card-2 ${mounted ? 'pop-in' : ''}`} style={{ animationDelay: '1200ms' }}>
                        <div className="card-icon-wrapper"><Trophy size={20} className="icon-gold" /></div>
                        <div>
                            <p className="card-title">Prêmio Midaz</p>
                            <p className="card-subtitle">2ª melhor clínica veterinária na avaliação dos clientes</p>
                        </div>
                    </div>

                    <div className={`glass-card-pop card-3 ${mounted ? 'pop-in' : ''}`} style={{ animationDelay: '1400ms' }}>
                        <div className="card-icon-wrapper"><Star size={20} className="icon-gold fill-gold" /></div>
                        <div>
                            <p className="card-title">4.8 Avaliações</p>
                            <p className="card-subtitle">+ 12.000 atendimentos anuais</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator" onClick={scrollToServices}>
                <span className="scroll-text">Descubra mais</span>
                <div className="mouse-icon">
                    <div className="wheel"></div>
                </div>
                <ChevronDown size={24} className="arrow-down" />
            </div>

            {/* Onda inferior */}
            <div className="wave-divider bottom">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C75.29,32.48,142.16,77.34,220.89,86.1,254.91,89.92,289.44,79.54,321.39,56.44Z" fill="var(--color-gray-50)"></path>
                </svg>
            </div>
        </section>
    );
}

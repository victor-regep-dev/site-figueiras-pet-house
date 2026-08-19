import { useState, useEffect, useRef } from 'react';
import { Button } from '../components/Button';
import { Stethoscope, Bath, Home, Pill } from 'lucide-react';
import aboutImage from '../assets/petz-04.jpg'; // Usando uma das imagens pets disponíveis pra a seção sobre
import './About.css';

// Componente simples para contador numérico animado (Counter)
function AnimatedCounter({ target, duration = 2000, prefix = "", suffix = "" }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime = null;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing function (easeOutExpo)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            setCount(Math.floor(easeProgress * target));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, target, duration]);

    return (
        <div ref={counterRef} className="counter-number">
            {prefix}{count.toLocaleString('pt-BR')}{suffix}
        </div>
    );
}


export function About() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const differentials = [
        { icon: <Stethoscope size={24} />, title: "Clínica Especializada e Centro Cirúrgico" },
        { icon: <Bath size={24} />, title: "Banho e Tosa Profissional" },
        { icon: <Home size={24} />, title: "Hotel & Creche Pet" },
        { icon: <Pill size={24} />, title: "Loja e Farmácia Pet" }
    ];

    return (
        <section id="sobre" className="about-section" ref={sectionRef}>
            <div className="container">
                <div className="about-grid">

                    {/* Seção Imagem Responsiva (Esquerda no Desktop, Cima no Mobile) */}
                    <div className={`about-image-wrapper ${isVisible ? 'slide-in-left' : ''}`}>
                        <div className="image-blob-bg"></div>
                        <img src={aboutImage} alt="Veterinária cuidando de um cãozinho na Figueira's House Pet" className="about-image" />

                        {/* Elemento decorativo flotante */}
                        <div className="floating-badge-about glass">
                            <span className="emoji">❤️</span>
                            <div>
                                <p className="badge-title">Amor incondicional</p>
                                <p className="badge-subtitle">Em cada atendimento</p>
                            </div>
                        </div>
                    </div>

                    {/* Seção Texto (Direita no Desktop, Baixo no Mobile) */}
                    <div className={`about-content ${isVisible ? 'animate-fade-in-up' : ''}`}>
                        <span className="section-label">Nossa história</span>
                        <h2 className="section-title">
                            Muito mais que um pet shop. <br />
                            <span className="text-primary">Um lar para o seu melhor amigo.</span>
                        </h2>

                        <p className="about-text">
                            A <strong>Figueiras House Pet</strong> nasceu em 2020 com um propósito
                            muito claro: oferecer um ambiente verdadeiramente acolhedor,
                            seguro e especializado para os nossos pequenos amigos.
                        </p>
                        <p className="about-text">
                            Reconhecida pelo Prêmio MIDAZ como a 2ª melhor clínica veterinária de Santo André, nossa equipe trata cada animal com carinho individual, respeito e atenção especializada.
                            <strong> Aqui, seu pet não é apenas um cliente — é parte da nossa família.</strong>
                        </p>

                        {/* Diferenciais Grid */}
                        <div className="differentials-grid">
                            {differentials.map((item, index) => (
                                <div key={index} className="differential-item">
                                    <div className="diff-icon-wrapper">
                                        {item.icon}
                                    </div>
                                    <span className="diff-title">{item.title}</span>
                                </div>
                            ))}
                        </div>


                    </div>
                </div>

                {/* Contadores */}
                <div className={`counters-wrapper ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '300ms' }}>
                    <div className="counter-item">
                        <AnimatedCounter target={12000} prefix="+ " />
                        <span className="counter-label">atendimentos anuais</span>
                    </div>
                    <div className="counter-item divider"></div>

                    <div className="counter-item">
                        <AnimatedCounter target={5} prefix="+" />
                        <span className="counter-label">Anos de experiência</span>
                    </div>
                    <div className="counter-item divider"></div>

                    <div className="counter-item">
                        <div className="counter-number">4.8 <span className="text-accent text-2xl">★</span></div>
                        <span className="counter-label">Baseado em +100 avaliações no Google</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

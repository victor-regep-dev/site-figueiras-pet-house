import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
    {
        id: 1,
        rating: 5,
        text: "Excelente! Se vc quiser que o seu pet saia do banho \"impecável\", pode confiar! Somos clientes há um bom tempo e não abro mão dos cuidados que eles dão no nosso pet. O serviço de táxi dog deles é ótimo também. São muito carinhosos!",
        author: "Roberta Lhano",
        petInfo: "Cliente Fiel"
    },
    {
        id: 2,
        rating: 5,
        text: "Fui muito bem atendida desde o WhatsApp até o dia de levar a minha gatinha para o banho. Tive que ficar lá e vi que ela foi muito bem manuseada, cuidada e chegou em casa 0 estressada, cheirosa, sem nós e com as patinhas bem tosadinhas. Atendeu as minhas expectativas em todos os aspectos! O preço é justo e o atendimento é excepcional",
        author: "Bruna Martins",
        petInfo: "Tutora de Gato"
    },
    {
        id: 3,
        rating: 5,
        text: "Clínica competente. Veterinárias excelentes. Cirurgião e anestesista são os melhores do ABC",
        author: "Larissa Zambom",
        petInfo: "Cliente Satisfeita"
    },
    {
        id: 4,
        rating: 5,
        text: "Excelente, profissionais nota 10, todos muito simpáticos! Preço muito justo. Tem estacionamento amplo na frente, vários mimos a venda para pets. Recomendadíssimo.",
        author: "Rodrigo Grillo",
        petInfo: "Cliente satisfeito"
    }
];

export function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const totalSlides = testimonialsData.length;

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

    useEffect(() => {
        if (!isHovered) {
            const interval = setInterval(() => {
                setActiveIndex((prev) => (prev + 1) % totalSlides);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [isHovered, totalSlides]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    };

    const handleDotClick = (index) => {
        setActiveIndex(index);
    };

    return (
        <section id="depoimentos" className="testimonials-section" ref={sectionRef}>
            <div className="container">
                <div className={`testimonials-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <div className="google-badge-wrapper">
                        <div className="google-badge">
                            <span className="text-xl mr-2">⭐</span> 4.8 · Baseado em +100 avaliações no Google
                        </div>
                    </div>
                    <h2 className="section-title text-white">O que dizem sobre nós</h2>
                    <p className="testimonials-subtitle">O amor e a dedicação que entregamos voltam em forma de sorrisos.</p>
                </div>

                <div
                    className={`carousel-wrapper ${isVisible ? 'animate-fade-in-up' : ''}`}
                    style={{ animationDelay: '200ms' }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Seta Esquerda */}
                    <button className="carousel-nav-btn prev" onClick={handlePrev} aria-label="Depoimento anterior">
                        <ChevronLeft size={24} />
                    </button>

                    <div className="carousel-track-container">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {testimonialsData.map((testimonial) => (
                                <div key={testimonial.id} className="carousel-slide">
                                    <div className="testimonial-card glass-dark">
                                        <div className="stars">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} size={20} fill="var(--color-accent)" color="var(--color-accent)" />
                                            ))}
                                        </div>
                                        <p className="testimonial-text">"{testimonial.text}"</p>
                                        <div className="testimonial-author-box">
                                            <div className="author-avatar">{testimonial.author.charAt(0)}</div>
                                            <div className="author-info">
                                                <h4 className="author-name">{testimonial.author}</h4>
                                                <p className="pet-info">{testimonial.petInfo}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Seta Direita */}
                    <button className="carousel-nav-btn next" onClick={handleNext} aria-label="Próximo depoimento">
                        <ChevronRight size={24} />
                    </button>

                    {/* Dots */}
                    <div className="carousel-dots">
                        {testimonialsData.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => handleDotClick(index)}
                                aria-label={`Ir para slide ${index + 1}`}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

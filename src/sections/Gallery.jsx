import { useState, useEffect, useRef } from 'react';
import { PawPrint, X, ChevronLeft, ChevronRight } from 'lucide-react';
import './Gallery.css';

// Galeria de fotos atualizada
const galleryData = [
    // RECEPÇÃO
    { id: 10, category: ['TODAS AS FOTOS', 'RECEPÇÃO'], img: '/fotos/recepcao/recepcao-01.jpg', petName: 'Recepção', service: '' },
    { id: 11, category: ['TODAS AS FOTOS', 'RECEPÇÃO'], img: '/fotos/recepcao/recepcao-02.jpg', petName: 'Recepção', service: '' },
    // LOJA
    { id: 6, category: ['TODAS AS FOTOS', 'LOJA'], img: '/fotos/loja/loja.jpg', petName: 'Loja', service: '' },
    { id: 7, category: ['TODAS AS FOTOS', 'LOJA'], img: '/fotos/loja/loja-02.jpg', petName: 'Loja', service: '' },
    { id: 8, category: ['TODAS AS FOTOS', 'LOJA'], img: '/fotos/loja/loja-03.jpg', petName: 'Loja', service: '' },
    { id: 9, category: ['TODAS AS FOTOS', 'LOJA'], img: '/fotos/loja/vitrine-loja.jpg', petName: 'Loja', service: '' },
    { id: 15, category: ['TODAS AS FOTOS', 'LOJA'], img: '/fotos/loja/loja-04.jpg', petName: 'Loja', service: '' },
    // CONSULTÓRIO E CENTRO CIRÚRGICO
    { id: 3, category: ['TODAS AS FOTOS', 'CONSULTÓRIO E CENTRO CIRÚRGICO'], img: '/fotos/centro-cirurgico-consultorio/consutorio.jpg', petName: 'Consultório', service: '' },
    { id: 2, category: ['TODAS AS FOTOS', 'CONSULTÓRIO E CENTRO CIRÚRGICO'], img: '/fotos/centro-cirurgico-consultorio/centro-cirurgico.jpg', petName: 'Centro Cirúrgico', service: '' },
    // DAY CARE
    { id: 4, category: ['TODAS AS FOTOS', 'DAY CARE'], img: '/fotos/day-care/day-care-01.jpg', petName: 'Day Care', service: '' },
    { id: 5, category: ['TODAS AS FOTOS', 'DAY CARE'], img: '/fotos/day-care/day-care-02.jpg', petName: 'Day Care', service: '' },
    // BANHO, SECAGEM E TOSA
    { id: 12, category: ['TODAS AS FOTOS', 'BANHO, SECAGEM E TOSA'], img: '/fotos/banho-tosa-secagem/banho-secagem.jpg', petName: 'Banho e Secagem', service: '' },
    { id: 13, category: ['TODAS AS FOTOS', 'BANHO, SECAGEM E TOSA'], img: '/fotos/banho-tosa-secagem/banho-tosa.jpg', petName: 'Banho & Tosa', service: '' },
    { id: 14, category: ['TODAS AS FOTOS', 'BANHO, SECAGEM E TOSA'], img: '/fotos/banho-tosa-secagem/sala-tosa-01.jpg', petName: 'Sala de Tosa', service: '' },
];

const filters = ['TODAS AS FOTOS', 'RECEPÇÃO', 'LOJA', 'CONSULTÓRIO E CENTRO CIRÚRGICO', 'DAY CARE', 'BANHO, SECAGEM E TOSA'];

export function Gallery() {
    const [activeFilter, setActiveFilter] = useState('TODAS AS FOTOS');
    const [isVisible, setIsVisible] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const filteredData = activeFilter === 'TODAS AS FOTOS'
        ? galleryData
        : galleryData.filter(item => item.category.includes(activeFilter));

    // Fechar com tecla Escape e navegar com setas
    useEffect(() => {
        const handleKey = (e) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowRight') setLightboxIndex(i => (i + 1) % filteredData.length);
            if (e.key === 'ArrowLeft') setLightboxIndex(i => (i - 1 + filteredData.length) % filteredData.length);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [lightboxIndex, filteredData.length]);

    // Bloquear scroll do body quando lightbox está aberto
    useEffect(() => {
        if (lightboxIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [lightboxIndex]);



    return (
        <section id="galeria" className="gallery-section" ref={sectionRef}>
            <div className="container">
                <div className={`gallery-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <span className="section-label-center">Nosso Trabalho</span>
                    <h2 className="section-title">Beleza e cuidado em cada detalhe</h2>
                </div>

                {/* Filtros */}
                <div className={`gallery-filters ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '200ms' }}>
                    {filters.map(filter => (
                        <button
                            key={filter}
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Grid de Fotos */}
                <div className={`masonry-grid ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '400ms' }}>
                    {filteredData.map((item, index) => (
                        <div key={item.id} className="masonry-item" onClick={() => setLightboxIndex(index)}>
                            <div className="gallery-card standard-card">
                                <img src={item.img} alt={`${item.petName}`} className="gallery-img" />
                                <div className="gallery-overlay">
                                    <div className="overlay-content">
                                        <PawPrint size={32} className="overlay-icon" />
                                        <h4 className="overlay-title">{item.petName}</h4>
                                        <p className="overlay-service">{item.service}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
                    <button className="lightbox-close" onClick={() => setLightboxIndex(null)}>
                        <X size={28} />
                    </button>
                    <button
                        className="lightbox-nav lightbox-prev"
                        onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i - 1 + filteredData.length) % filteredData.length); }}
                    >
                        <ChevronLeft size={36} />
                    </button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={filteredData[lightboxIndex].img}
                            alt={filteredData[lightboxIndex].petName}
                            className="lightbox-img"
                        />
                        <p className="lightbox-caption">{filteredData[lightboxIndex].petName}</p>
                    </div>
                    <button
                        className="lightbox-nav lightbox-next"
                        onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i + 1) % filteredData.length); }}
                    >
                        <ChevronRight size={36} />
                    </button>
                </div>
            )}
        </section>
    );
}

import { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft, Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react';
import './OzonePage.css';

const ozonePhotos = [
    { src: '/fotos/foto-nova-ozonio-01.jpg', title: 'Banho de Ozônio' },
    { src: '/fotos/foto-nova-ozonio-02.jpg', title: 'Equipamento de Ozonização' },
    { src: '/fotos/foto-nova-ozonio-03.jpg', title: 'Processo de Banho' },
];

export function OzonePage({ onBack, onSchedule }) {
    const [lightboxIndex, setLightboxIndex] = useState(null);

    // Fechar com tecla Escape e navegar com setas
    useEffect(() => {
        const handleKey = (e) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowRight') setLightboxIndex(i => (i + 1) % ozonePhotos.length);
            if (e.key === 'ArrowLeft') setLightboxIndex(i => (i - 1 + ozonePhotos.length) % ozonePhotos.length);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [lightboxIndex]);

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
        <main className="ozone-page">
            <div className="ozone-header">
                <div className="container">
                    <button className="btn-back" onClick={onBack}>
                        <ArrowLeft size={20} /> Voltar para a página principal
                    </button>
                    <h1 className="ozone-title">Banho de Ozônio</h1>
                    <p className="ozone-subtitle">Limpeza profunda e saúde garantida para o seu melhor amigo.</p>
                </div>
            </div>

            <div className="container ozone-content">
                <div className="ozone-grid">
                    <div className="ozone-text-section">
                        <h2>O que é e como é gerado o ozônio na água</h2>
                        <h3>O que é:</h3>
                        <p>O ozônio (O3) é um gás incolor, altamente reativo e oxidante, composto por três átomos de oxigênio.</p>

                        <h3>Como é produzido:</h3>
                        <p>Através de um equipamento chamado de ozonizador ou gerador de ozônio o oxigênio (O2) recebe uma descarga elétrica de alta tensão (15 KVA) cerca de 15.000 watts que causa sua quebra molecular rompendo as moléculas de oxigênio (O2) separando-as em átomos individuais de oxigênio (O).</p>
                        <p>Os átomos de oxigênio livres se ligam a outras moléculas de oxigênio (O) que não foram quebradas, formando o ozônio (O3).</p>
                        <p>Por fim este gás ozônio produzido é introduzido na água.</p>

                        <h2>Sobre nosso banho de ozônio</h2>
                        <p>Nosso <strong>gerador de ozônio é de última geração</strong>, ele produz até 40 vezes mais ozônio que os equipamentos comuns disponíveis no mercado, é totalmente digital, aquece a água na temperatura correta e nos permite dosar a quantidade de ozônio de acordo com o porte de cada pet.</p>
                        <p>O banho apenas com shampoo não garante a higienização completa, mas o banho com o ozônio após o enxague e retirada do shampoo, condicionador e neutralizador de odores é o que vai garantir a limpeza e proteção da pele e da pelagem do animal, pois o ozônio tem ação oxidante, combatendo dermatites, lesões cutâneas, elimina pulgas, carrapatos e outros parasitas.</p>
                        <p>O ozônio potencializa a ação de produtos dermatológicos como os shampoos medicamentosos através da abertura das fibras dos pelos, melhorando o aspecto da pele e do pelo.</p>
                        <p>Aqui na Figueiras House Pet fazemos o processo correto que é o banho de ozônio depois do enxague, pois se o ozônio for misturado a produtos químicos como shampoos e outros durante o banho ele perde sua eficácia.</p>
                        <p>A molécula de ozônio é extremamente segura e sem contra indicações promovendo uma limpeza profunda por todo o corpo do animal, desinfetando a língua, olhos, orelhas e principalmente as patas e vãos dos dedos, assim, depois do banho o seu pet estará completamente limpinho para subir no sofá e na sua cama, livre de bactérias.</p>
                        <p>E o melhor, todo esse cuidado essencial custa muito pouco, para saber mais a respeito do ozônio consulte a nossa recepção e agende agora mesmo. Você nunca mais vai querer o banho comum para o seu amiguinho.</p>
                        
                        <div className="ozone-actions">
                            <Button variant="primary" size="lg" onClick={onSchedule} className="btn-agenda-aqui">
                                <Calendar size={20} />
                                Agenda aqui
                            </Button>
                        </div>
                    </div>

                    <div className="ozone-image-wrapper">
                        <img 
                            src="/fotos/foto-nova-ozonio-01.jpg" 
                            alt="Cachorro recebendo banho de ozônio" 
                            className="ozone-hero-img" 
                            onClick={() => setLightboxIndex(0)}
                            style={{ cursor: 'pointer' }}
                        />
                        
                        <div className="ozone-photo-gallery">
                            <img 
                                src="/fotos/foto-nova-ozonio-02.jpg" 
                                alt="Banho de ozônio - processo 1" 
                                className="ozone-gallery-img" 
                                onClick={() => setLightboxIndex(1)}
                                style={{ cursor: 'pointer' }}
                            />
                            <img 
                                src="/fotos/foto-nova-ozonio-03.jpg" 
                                alt="Banho de ozônio - processo 2" 
                                className="ozone-gallery-img" 
                                onClick={() => setLightboxIndex(2)}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>

                        <div className="floating-badge-ozone glass">
                            <span className="emoji">🫧</span>
                            <div>
                                <p className="badge-title">Limpeza e Proteção</p>
                                <p className="badge-subtitle">Garantido</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox do Ozônio */}
            {lightboxIndex !== null && (
                <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
                    <button className="lightbox-close" onClick={() => setLightboxIndex(null)}>
                        <X size={28} />
                    </button>
                    <button
                        className="lightbox-nav lightbox-prev"
                        onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i - 1 + ozonePhotos.length) % ozonePhotos.length); }}
                    >
                        <ChevronLeft size={36} />
                    </button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={ozonePhotos[lightboxIndex].src}
                            alt={ozonePhotos[lightboxIndex].title}
                            className="lightbox-img"
                        />
                        <p className="lightbox-caption">{ozonePhotos[lightboxIndex].title}</p>
                    </div>
                    <button
                        className="lightbox-nav lightbox-next"
                        onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i + 1) % ozonePhotos.length); }}
                    >
                        <ChevronRight size={36} />
                    </button>
                </div>
            )}
        </main>
    );
}

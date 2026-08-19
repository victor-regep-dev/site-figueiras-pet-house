import { useState, useEffect, useRef } from 'react';
import { Sparkles, Trophy, ShieldCheck, Eye, HeartHandshake, Smile, Car, Thermometer, Camera } from 'lucide-react';
import './Differentials.css';

const diffData = [
    {
        icon: <Sparkles size={32} />,
        title: "Atendimento 100% Personalizado",
        desc: "Cada pet tem suas particularidades. Aqui, tratamos todos com atenção individual e paciência infinita."
    },
    {
        icon: <Car size={32} />,
        title: "Acesso",
        desc: "Excelente localização e amplo estacionamento próprio no local."
    },
    {
        icon: <Thermometer size={32} />,
        title: "Conforto",
        desc: "Todos os nossos ambientes são climatizados inclusive o banho e tosa que dispõem de ar condicionado individual para garantir todo o conforto para os pets."
    },
    {
        icon: <Camera size={32} />,
        title: "Segurança",
        desc: "Todos os nossos ambientes são monitorados por câmeras a fim de garantirmos a total segurança dos pets sob a nossa responsabilidade, principalmente dentro da área do banho e tosa."
    },
    {
        icon: <Trophy size={32} />,
        title: "Premiada pelo MIDAZ",
        desc: "2ª melhor clínica veterinária de Santo André — um reconhecimento verdadeiro do nosso amor e dedicação aos animais."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Alta Qualidade",
        desc: "Usamos apenas produtos veterinários premium, rigorosamente seguros e atestados para seu pet."
    },
    {
        icon: <Eye size={32} />,
        title: "Transparência Total",
        desc: "Você pode acompanhar todo o processo do banho e tosa através de um vidro numa área confortável da nossa recepção."
    },
    {
        icon: <Smile size={32} />,
        title: "Ambiente Higienizado",
        desc: "Protocolos rigorosos de limpeza e esterilização hospitalar em todos os ambientes e equipamentos da clínica."
    },
    {
        icon: <HeartHandshake size={32} />,
        title: "Profissionais Apaixonados",
        desc: "Nossa equipe não apenas trabalha com pets, ela é formada apenas por pessoas que amam os animais."
    }
];

export function Differentials() {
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

    return (
        <section className="differentials-section" ref={sectionRef}>
            <div className="container">
                <div className={`diff-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <h2 className="section-title text-white">Por que a Figueiras House Pet?</h2>
                    <p className="diff-subtitle">Diferenciais que nos tornaram uma das melhores Clínicas Veterinárias do ABC</p>
                </div>

                <div className="diff-cards-grid">
                    {diffData.map((item, index) => (
                        <div
                            key={index}
                            className={`diff-card ${isVisible ? 'animate-fade-in-up' : ''}`}
                            style={{ animationDelay: `${200 + (index * 100)}ms` }}
                        >
                            <div className="diff-card-icon">
                                {item.icon}
                            </div>
                            <h3 className="diff-card-title">{item.title}</h3>
                            <p className="diff-card-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

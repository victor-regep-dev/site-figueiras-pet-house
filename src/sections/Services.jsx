import { useState, useEffect, useRef } from 'react';
import {
    Bath,
    Scissors,
    Droplets,
    Sparkles,
    Stethoscope,
    Home,
    Car,
    ShoppingBag,
    Microscope,
    Store,
    Activity
} from 'lucide-react';
import { Button } from '../components/Button';
import './Services.css';

const servicesData = [
    {
        icon: <Bath size={32} />,
        title: "Banho e Tosa Completo",
        desc: "Inclui: limpeza de ouvidos, corte de unha, secagem profissional, escovação e perfume. No primeiro banho: tosa higiênica de cortesia.",
        cta: "Agendar"
    },
    {
        icon: <Scissors size={32} />,
        title: "Tosa Higiênica",
        desc: "Higiene das partes íntimas, patas e rostinho, trazendo conforto e delicadeza.",
        cta: "Agendar"
    },
    {
        icon: <Droplets size={32} />,
        title: "Banho de Ozônio",
        desc: "Tratamento com água ozônizada com ação fungicida e bactericida, promovendo saúde profunda da pele e do pelo do seu animal.",
        cta: "Saiba mais",
        action: 'ozonio'
    },
    {
        icon: <Sparkles size={32} />,
        title: "Hidratação de Pelagem",
        desc: "Tratamento nutritivo que restaura o brilho, a maciez e a vitalidade do pelo, ideal para raças com pelo longo.",
        cta: "Agendar"
    },
    {
        icon: <Stethoscope size={32} />,
        title: "Atendimento Veterinário",
        desc: "Consultas, vacinas e exames com médicos veterinários próprios.",
        cta: "Agendar"
    },
    {
        icon: <Microscope size={32} />,
        title: "Dermatologia",
        desc: "Dermatogista própria com atendimento local e à domicílio na região do ABC.",
        cta: "Agendar"
    },
    {
        icon: <Activity size={32} />,
        title: "Centro Cirúrgico",
        desc: "Castração, limpeza de tártaro, e cirurgias.",
        cta: "Saiba mais"
    },
    {
        icon: <Store size={32} />,
        title: "Loja Pet",
        desc: "Acessórios, Brinquedos, Petiscos, Produtos Higiênicos e muito mais.",
        cta: "Ver produtos"
    },
    {
        icon: <ShoppingBag size={32} />,
        title: "Farmácia Pet",
        desc: "Medicamentos, suplementos, antipulgas, vacinas e produtos veterinários com orientação especializada.",
        cta: "Ver produtos"
    },
    {
        icon: <Home size={32} />,
        title: "Hotel & Creche Pet",
        desc: "Ambiente seguro, acolhedor e monitorado para seu pet ficar feliz enquanto você viaja ou trabalha.",
        cta: "Saiba mais"
    },
    {
        icon: <Car size={32} />,
        title: "Taxi Dog",
        desc: "Serviço de transporte especializado e seguro para buscar e levar seu pet até a clínica com todo conforto.",
        cta: "Saiba mais"
    }
];

export function Services({ onNavigateToOzonio }) {
    const [isVisible, setIsVisible] = useState(false);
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


    return (
        <section id="servicos" className="services-section" ref={sectionRef}>
            <div className="container">
                <div className={`services-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <span className="section-label-center">O que oferecemos</span>
                    <h2 className="section-title">
                        Serviços Premium para<br /> o bem-estar do seu pet
                    </h2>
                    <p className="services-subtitle">
                        Estrutura completa e profissionais dedicados para garantir que seu melhor amigo receba os melhores cuidados.
                    </p>
                </div>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className={`service-card ${isVisible ? 'pop-in' : ''}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>
                            {service.action === 'ozonio' ? (
                                <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', justifyContent: 'center', width: '100%' }}>
                                    <Button variant="outline" onClick={onNavigateToOzonio}>
                                        {service.cta}
                                    </Button>
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

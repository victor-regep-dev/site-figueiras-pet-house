import { useState, useRef, useEffect } from 'react';
import { PawPrint } from 'lucide-react';
import './FAQ.css';

const faqData = [
    {
        question: "O que está incluso no banho?",
        answer: "Todo banho na Figueiras House Pet inclui:<br/>• Limpeza completa de ouvidos com produtos veterinários adequados<br/>• Corte e lixamento de unhas com segurança<br/>• Secagem profissional com equipamentos modernos<br/>• Escovação do pelo<br/>• Aplicação de perfume pet safe<br/>• Laço ou bandana (opcional)<br/><br/>⭐ <strong>CORTESIA NO PRIMEIRO BANHO:</strong> Tosa higiênica gratuita para novos clientes!"
    },
    {
        question: "Vocês têm espaço para acompanhar o banho?",
        answer: "Sim! Temos um espaço amplo e confortável na recepção com visão direta para o salão de banho e tosa através de um vidro panorâmico. Você pode acompanhar todo o processo de higienização do seu pet com tranquilidade, enquanto aguarda em um ambiente climatizado e acolhedor."
    },
    {
        question: "O que é o banho de ozônio e quais são seus benefícios?",
        answer: "O banho de ozônio é um tratamento inovador feito com água ozônizada, onde o ozônio é infundido diretamente na água do banho. Seus benefícios:<br/>• Age como fungicida natural, eliminando fungos e prevenindo micoses<br/>• Tem ação bactericida potente, combatendo bactérias na pele<br/>• Reduz odores de forma mais eficaz que shampoos convencionais<br/>• Melhora a saúde da pele e do pelo em profundidade<br/>• É 100% seguro e não causa irritações<br/><br/>Ideal para pets com dermatites, alergias ou odores intensos."
    },
    {
        question: "Como funciona o agendamento?",
        answer: "O agendamento é feito diretamente pelo nosso site (clique em 'Agendar') ou via WhatsApp. Você escolhe o serviço, informa os dados do seu pet e seleciona o melhor dia e horário disponível. Após o envio, nossa equipe confirma em até 30 minutos pelo WhatsApp."
    },
    {
        question: "Vocês atendem todas as raças e portes?",
        answer: "Sim! Atendemos cães e gatos de todos os portes e raças, desde filhotes até seniores. Temos equipamentos e produtos adequados para cada tipo de pelo e particularidade do animal."
    },
    {
        question: "Qual é o horário de funcionamento?",
        answer: "<strong>Segunda a Sexta:</strong> 07h30 às 19h<br/><strong>Sábado:</strong> 08h às 16h<br/><strong>Domingo:</strong> Fechado<br/><strong>Feriados:</strong> Consulte disponibilidade pelo WhatsApp."
    },
    {
        question: "Vocês oferecem serviço de Taxi Dog?",
        answer: "Sim! Oferecemos serviço de transporte especializado com veículo adaptado e confortável para buscar e levar seu pet com segurança. Consulte a disponibilidade e área de cobertura pelo WhatsApp."
    },
    {
        question: "O hotel pet é seguro? Como funciona?",
        answer: "Nosso hotel e creche pet conta com monitoramento por câmeras constante, ambientes higienizados e muito seguro. Seu pet terá alimentação controlada, várias atividades são realizadas todos os dias visando a diversão e socialização dos cães. A carteira de vacinação e o teste de giárdia são obrigatórios para check-in."
    },
    {
        question: "Quais formas de pagamento são aceitas?",
        answer: "Aceitamos: Pix, cartões de débito e crédito (todas as bandeiras), dinheiro e transferência bancária. Consulte condições especiais para pacotes e fidelidade."
    }
];

// Accordion Item Component
function AccordionItem({ question, answer, isOpen, onClick }) {
    const contentHeight = useRef();

    return (
        <div className={`accordion-item ${isOpen ? 'active' : ''}`}>
            <button
                className="accordion-header"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className="accordion-title">{question}</span>
                <div className={`accordion-icon-box ${isOpen ? 'rotate' : ''}`}>
                    <PawPrint size={20} className="paw-icon" />
                </div>
            </button>

            <div
                className="accordion-collapse"
                style={{
                    height: isOpen ? `${contentHeight.current?.scrollHeight}px` : "0px",
                    opacity: isOpen ? 1 : 0
                }}
            >
                <div
                    className="accordion-body"
                    ref={contentHeight}
                    dangerouslySetInnerHTML={{ __html: answer }}
                />
            </div>
        </div>
    );
}

export function FAQ() {
    const [openIndex, setOpenIndex] = useState(0); // Primeiro aberto por padrão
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

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="faq-section" ref={sectionRef}>
            <div className="container">

                <div className={`faq-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <span className="section-label-center">Transparência</span>
                    <h2 className="section-title">Dúvidas Frequentes</h2>
                    <p className="faq-subtitle">Tudo o que você precisa saber sobre nossos serviços</p>
                </div>

                <div className={`faq-accordion-wrapper ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '200ms' }}>
                    {faqData.map((faq, index) => (
                        <AccordionItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}

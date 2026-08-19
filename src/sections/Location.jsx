import { useState, useRef, useEffect } from 'react';
import { Button } from '../components/Button';
import { MapPin, Phone, MessageCircle, Instagram, Mail, Clock, Send } from 'lucide-react';
import { OpeningStatus } from '../components/OpeningStatus';
import './Location.css';

export function Location() {
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        service: '',
        message: ''
    });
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Mask for WhatsApp
        if (name === 'whatsapp') {
            let v = value.replace(/\D/g, "");
            v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
            v = v.replace(/(\d)(\d{4})$/, "$1-$2");
            setFormData({ ...formData, [name]: v });
            return;
        }
        setFormData({ ...formData, [name]: value });
    };

    const handleWhatsAppSend = (e) => {
        e.preventDefault();
        const msg = `🐾 *Novo Contato via Site*\n\n*Nome:* ${formData.name}\n*WhatsApp:* ${formData.whatsapp}\n*Interesse:* ${formData.service}\n\n*Mensagem:* ${formData.message}`;
        const url = `https://api.whatsapp.com/send?phone=5511955562405&text=${encodeURIComponent(msg)}`;
        window.open(url, '_blank');
    };

    return (
        <section id="contato" className="location-section" ref={sectionRef}>
            <div className="container">
                <div className={`location-header text-center ${isVisible ? 'animate-fade-in-up' : ''}`}>
                    <span className="section-label-center">Onde Estamos</span>
                    <h2 className="section-title">Venha nos visitar em Santo André</h2>
                </div>

                <div className="location-grid">

                    {/* MAPA */}
                    <div className={`map-container ${isVisible ? 'slide-in-left' : ''}`}>
                        {/* Google Maps Embed Dummy */}
                        <div className="map-embed glass">
                            <iframe
                                src="https://maps.google.com/maps?q=Rua%20das%20Figueiras%2C%201556%20-%20Bairro%20Campestre%2C%20Santo%20Andr%C3%A9%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Mapa de Localização Figueira's House Pet"
                            ></iframe>
                            <div className="map-overlay-info">
                                <div className="map-badge">
                                    <MapPin size={16} /> <span>Rua das Figueiras, 1556</span>
                                </div>
                            </div>
                        </div>

                        <div className="contact-info-cards mt-4">
                            <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                                <MapPin className="info-icon" />
                                <div>
                                    <h4>Endereço</h4>
                                    <p>Rua das Figueiras, 1556 - Bairro Campestre, Santo André - SP</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <Clock className="info-icon" />
                                <div>
                                    <h4>Horário</h4>
                                    <p>Seg-Sex: 07h30-19h</p>
                                    <p>Sáb: 08h-16h</p>
                                    <OpeningStatus />
                                </div>
                            </div>
                            <div className="info-card">
                                <Phone className="info-icon" />
                                <div>
                                    <h4>Telefone</h4>
                                    <p>(11) 95556-2405</p>
                                </div>
                            </div>
                            <div className="social-mini-links">
                                <a href="https://instagram.com/figueirahousepet" className="sml-icon"><Instagram size={20} /></a>
                                <a href="mailto:contato@figueirahousepet.com.br" className="sml-icon"><Mail size={20} /></a>
                            </div>
                        </div>
                    </div>

                    {/* FORMULÁRIO */}
                    <div className={`contact-form-container ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '200ms' }}>
                        <div className="contact-form-wrapper glass-dark-alt">
                            <div className="form-header">
                                <h3>Fale Conosco Rapidamente</h3>
                                <p>Mande uma mensagem direta para o nosso WhatsApp da recepção.</p>
                            </div>

                            <form onSubmit={handleWhatsAppSend} className="quick-contact-form">
                                <div className="input-group">
                                    <label>Seu Nome</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-input" placeholder="Como podemos te chamar?" />
                                </div>

                                <div className="input-group">
                                    <label>WhatsApp</label>
                                    <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required className="form-input" placeholder="(11) 90000-0000" />
                                </div>

                                <div className="input-group">
                                    <label>Serviço de Interesse</label>
                                    <select name="service" value={formData.service} onChange={handleChange} required className="form-input select">
                                        <option value="">Selecione uma opção...</option>
                                        <option value="Banho e Tosa">Banho e Tosa</option>
                                        <option value="Clínica Veterinária">Clínica Veterinária</option>
                                        <option value="Hotel/Creche">Hotel/Creche</option>
                                        <option value="Apenas uma dúvida">Apenas uma dúvida</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label>Mensagem</label>
                                    <textarea name="message" value={formData.message} onChange={handleChange} rows="3" required className="form-input" placeholder="Escreva os detalhes aqui..."></textarea>
                                </div>

                                <Button type="submit" variant="primary" fullWidth className="whatsapp-send-btn mt-2">
                                    <MessageCircle size={20} /> Enviar via WhatsApp <Send size={16} className="ml-2" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

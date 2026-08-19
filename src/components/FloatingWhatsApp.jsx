import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
    const whatsappNumber = '5511955562405'; // Novo número API
    const message = 'Olá! Vim pelo site e gostaria de tirar algumas dúvidas.';
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

    return (
        <div className="floating-whatsapp-container">
            <div className="whatsapp-tooltip">Fale conosco agora!</div>
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-whatsapp animate-pulse-whatsapp"
                aria-label="Falar no WhatsApp"
            >
                <span className="whatsapp-badge">1</span>
                <MessageCircle size={32} color="#fff" />
            </a>
        </div>
    );
}

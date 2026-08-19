import { useState, useEffect } from 'react';
import './OpeningStatus.css';

export function OpeningStatus() {
    const [status, setStatus] = useState({ isOpen: false, text: 'Estamos fechados' });

    useEffect(() => {
        const checkStatus = () => {
            const now = new Date();
            // Ajuste para o fuso horário de Brasília (UTC-3) caso o servidor/ambiente seja diferente
            // No caso do navegador do cliente, o new Date() já pega o local.
            const day = now.getDay(); // 0 = Domingo, 1 = Segunda...
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const time = hours * 100 + minutes;

            let isOpen = false;

            if (day >= 1 && day <= 5) { // Seg-Sex
                if (time >= 730 && time < 1900) {
                    isOpen = true;
                }
            } else if (day === 6) { // Sáb
                if (time >= 800 && time < 1600) {
                    isOpen = true;
                }
            }

            setStatus({
                isOpen,
                text: isOpen ? 'Estamos Abertos' : 'Estamos fechados'
            });
        };

        checkStatus();
        const interval = setInterval(checkStatus, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`status-indicator ${status.isOpen ? 'open' : 'closed'}`}>
            <span className="status-dot"></span>
            <span className="status-text">{status.text}</span>
        </div>
    );
}

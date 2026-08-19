import { useState } from 'react';
import { Button } from '../components/Button';
import {
    Stethoscope, Bath, Scissors, Droplets,
    Sparkles, Home, ChevronRight, ChevronLeft,
    CheckCircle, Calendar, Clock
} from 'lucide-react';
import './Scheduling.css';

const servicesOptions = [
    { id: 'consulta', icon: <Stethoscope size={24} />, label: "Consulta Veterinária" },
    { id: 'banho_tosa', icon: <Bath size={24} />, label: "Banho e Tosa" },
    { id: 'tosa_higienica', icon: <Scissors size={24} />, label: "Tosa Higiênica" },
    { id: 'ozonio', icon: <Droplets size={24} />, label: "Banho de Ozônio" },
    { id: 'hidratacao', icon: <Sparkles size={24} />, label: "Hidratação" },
    { id: 'hotel', icon: <Home size={24} />, label: "Hotel/Creche" }
];

const availableTimes = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

export function Scheduling() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        service: '',
        petName: '',
        petSpecies: '',
        petBreed: '',
        petSize: '',
        petAge: '',
        petObs: '',
        ownerName: '',
        ownerWhatsapp: '',
        ownerEmail: '',
        ownerSource: '',
        date: '',
        time: ''
    });

    const [showConfetti, setShowConfetti] = useState(false);

    // Handle inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Mask for WhatsApp
        if (name === 'ownerWhatsapp') {
            let v = value.replace(/\D/g, "");
            v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
            v = v.replace(/(\d)(\d{4})$/, "$1-$2");
            setFormData({ ...formData, [name]: v });
            return;
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleServiceSelect = (id) => {
        setFormData({ ...formData, service: id });
    };

    const handleTimeSelect = (time) => {
        setFormData({ ...formData, time });
    };

    // Nav
    const nextStep = () => {
        if (currentStep < 5) setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const confirmScheduling = () => {
        setShowConfetti(true);
        setCurrentStep(5);

        // Simulate sending to whatsapp after 2 seconds or just open window
        const msg = `🐾 *Novo Agendamento*\n\nPet: ${formData.petName} (${formData.petSpecies}, ${formData.petAge})\nServiço: ${servicesOptions.find(s => s.id === formData.service)?.label}\nData: ${formData.date} às ${formData.time}\nTutor: ${formData.ownerName}`;
        const url = `https://api.whatsapp.com/send?phone=5511955562405&text=${encodeURIComponent(msg)}`;

        setTimeout(() => {
            window.open(url, '_blank');
            setShowConfetti(false); // reset pra nao ficar rodando infinito se a pessoa fechar no x
        }, 1500);
    };

    // Progress Bar Width
    const progressPercentage = ((currentStep - 1) / 4) * 100;

    const stepsLabels = ["Serviço", "Seu Pet", "Seus Dados", "Data/Hora", "Confirmação"];

    return (
        <section id="agendamento" className="scheduling-section">
            <div className="container">

                <div className="scheduling-header text-center">
                    <span className="section-label-center">Faça seu agendamento</span>
                    <h2 className="section-title text-white">Praticidade em cada pata</h2>
                </div>

                <div className="scheduling-card glass-dark-alt">

                    {/* Progress Bar */}
                    <div className="progress-container">
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${progressPercentage}%` }}
                            ></div>
                        </div>
                        <div className="progress-labels">
                            {stepsLabels.map((label, index) => (
                                <div key={index} className={`progress-label ${currentStep > index ? 'active' : ''} ${currentStep === index + 1 ? 'current' : ''}`}>
                                    <div className="step-circle">{index < currentStep - 1 ? <CheckCircle size={14} /> : index + 1}</div>
                                    <span className="step-text desktop-only-inline">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="step-content-container">

                        {/* STEP 1: Serviço */}
                        {currentStep === 1 && (
                            <div className="step-panel animate-fade-in-up">
                                <h3 className="step-title">1. O que seu pet precisa hoje?</h3>
                                <div className="services-selector-grid">
                                    {servicesOptions.map(service => (
                                        <div
                                            key={service.id}
                                            className={`service-select-card ${formData.service === service.id ? 'selected' : ''}`}
                                            onClick={() => handleServiceSelect(service.id)}
                                        >
                                            <div className="ss-icon">{service.icon}</div>
                                            <span>{service.label}</span>
                                            {formData.service === service.id && <div className="ss-check"><CheckCircle size={20} /></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Pet */}
                        {currentStep === 2 && (
                            <div className="step-panel animate-fade-in-up">
                                <h3 className="step-title">2. Conte-nos sobre o seu amigo</h3>
                                <div className="form-grid">
                                    <div className="input-group full-width">
                                        <label>Nome do Pet</label>
                                        <input type="text" name="petName" value={formData.petName} onChange={handleChange} placeholder="Ex: Rex, Luna..." className="form-input" />
                                    </div>

                                    <div className="input-group">
                                        <label>Espécie</label>
                                        <div className="radio-group">
                                            <label className={`radio-btn ${formData.petSpecies === 'Cão' ? 'active' : ''}`}>
                                                <input type="radio" name="petSpecies" value="Cão" onChange={handleChange} checked={formData.petSpecies === 'Cão'} /> 🐶 Cão
                                            </label>
                                            <label className={`radio-btn ${formData.petSpecies === 'Gato' ? 'active' : ''}`}>
                                                <input type="radio" name="petSpecies" value="Gato" onChange={handleChange} checked={formData.petSpecies === 'Gato'} /> 🐱 Gato
                                            </label>
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label>Raça</label>
                                        <input type="text" name="petBreed" value={formData.petBreed} onChange={handleChange} placeholder="Golden Retriever, SRD..." className="form-input" />
                                    </div>

                                    <div className="input-group full-width">
                                        <label>Porte</label>
                                        <div className="chips-group">
                                            {['Mini', 'Pequeno', 'Médio', 'Grande', 'Gigante'].map(size => (
                                                <div
                                                    key={size}
                                                    className={`chip ${formData.petSize === size ? 'active' : ''}`}
                                                    onClick={() => setFormData({ ...formData, petSize: size })}
                                                >
                                                    {size}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="input-group full-width">
                                        <label>Idade (Aproximada)</label>
                                        <div className="chips-group">
                                            {['Filhote (< 1 ano)', 'Adulto (1-7 anos)', 'Sênior (> 7 anos)'].map(age => (
                                                <div
                                                    key={age}
                                                    className={`chip ${formData.petAge === age ? 'active' : ''}`}
                                                    onClick={() => setFormData({ ...formData, petAge: age })}
                                                >
                                                    {age}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="input-group full-width">
                                        <label>Observações / Condições especiais</label>
                                        <textarea name="petObs" value={formData.petObs} onChange={handleChange} className="form-input" rows="2" placeholder="Ex: Alergia a shampoo comum, muito medroso com secador..."></textarea>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Tutor */}
                        {currentStep === 3 && (
                            <div className="step-panel animate-fade-in-up">
                                <h3 className="step-title">3. Seus Dados de Contato</h3>
                                <div className="form-grid">
                                    <div className="input-group full-width">
                                        <label>Nome Completo do Tutor</label>
                                        <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} placeholder="João da Silva" className="form-input" />
                                    </div>

                                    <div className="input-group">
                                        <label>WhatsApp</label>
                                        <input type="tel" name="ownerWhatsapp" value={formData.ownerWhatsapp} onChange={handleChange} placeholder="(11) 90000-0000" className="form-input" />
                                    </div>

                                    <div className="input-group">
                                        <label>E-mail (opcional)</label>
                                        <input type="email" name="ownerEmail" value={formData.ownerEmail} onChange={handleChange} placeholder="email@exemplo.com" className="form-input" />
                                    </div>

                                    <div className="input-group full-width">
                                        <label>Como nos conheceu?</label>
                                        <select name="ownerSource" value={formData.ownerSource} onChange={handleChange} className="form-input select">
                                            <option value="">Selecione uma opção</option>
                                            <option value="Instagram">Instagram</option>
                                            <option value="Google">Google / Pesquisa</option>
                                            <option value="Indicação">Indicação de amigo/parente</option>
                                            <option value="Rua">Passando na rua</option>
                                            <option value="Outro">Outro</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 4: Calendário */}
                        {currentStep === 4 && (
                            <div className="step-panel animate-fade-in-up">
                                <h3 className="step-title">4. Escolha o melhor momento</h3>
                                <div className="calendar-grid">
                                    <div className="date-picker-section">
                                        <label className="picker-label"><Calendar size={18} /> Data Desejada</label>
                                        <input type="date" name="date" value={formData.date} onChange={handleChange} className="form-input date-input" />
                                        <p className="hint-text">*A disponibilidade final será confirmada via WhatsApp.</p>
                                    </div>

                                    <div className="time-picker-section">
                                        <label className="picker-label"><Clock size={18} /> Horário de Preferência</label>
                                        <div className="time-chips-grid">
                                            {availableTimes.map(time => (
                                                <div
                                                    key={time}
                                                    className={`time-chip ${formData.time === time ? 'active' : ''}`}
                                                    onClick={() => handleTimeSelect(time)}
                                                >
                                                    {time}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 5: Confirmação */}
                        {currentStep === 5 && (
                            <div className="step-panel text-center animate-fade-in-up">

                                {showConfetti && (
                                    <div className="confetti-container">
                                        {[...Array(30)].map((_, i) => (
                                            <div key={i} className={`confetti piece-${i}`}></div>
                                        ))}
                                    </div>
                                )}

                                <div className="success-icon-wrapper">
                                    <CheckCircle size={64} className="icon-success animate-pulse-whatsapp" />
                                </div>

                                <h3 className="step-title">Quase lá! 🎉</h3>
                                <p className="confirmation-msg">Revise as informações antes de enviar sua solicitação para a nossa equipe.</p>

                                <div className="summary-card">
                                    <h4 className="summary-title">🐾 Resumo do Agendamento</h4>
                                    <ul className="summary-list">
                                        <li><strong>Pet:</strong> {formData.petName || 'Não informado'} {formData.petSpecies ? `(${formData.petSpecies})` : ''}</li>
                                        <li><strong>Serviço:</strong> {servicesOptions.find(s => s.id === formData.service)?.label || 'Não selecionado'}</li>
                                        <li><strong>Data/Hora:</strong> {formData.date ? formData.date.split('-').reverse().join('/') : 'Não informada'} às {formData.time || 'Não informado'}</li>
                                        <li><strong>Tutor:</strong> {formData.ownerName || 'Não informado'}</li>
                                        <li><strong>WhatsApp:</strong> {formData.ownerWhatsapp || 'Não informado'}</li>
                                    </ul>
                                </div>
                            </div>
                        )}

                    </div>

                    <div className="scheduling-footer">
                        {currentStep > 1 && currentStep <= 5 && (
                            <Button variant="outline" onClick={prevStep} className="btn-prev">
                                <ChevronLeft size={20} /> Voltar
                            </Button>
                        )}

                        {currentStep === 1 && <div></div> /* empty flex filler pra alinhar next a direita */}

                        {currentStep < 4 && (
                            <Button
                                variant="primary"
                                onClick={nextStep}
                                className="btn-next"
                                // Disable se não tiver selecionado passo 1
                                disabled={currentStep === 1 && !formData.service}
                            >
                                Próximo Passo <ChevronRight size={20} />
                            </Button>
                        )}

                        {currentStep === 4 && (
                            <Button
                                variant="primary"
                                onClick={confirmScheduling}
                                className="btn-next"
                                disabled={!formData.date || !formData.time}
                            >
                                Revisar e Finalizar <ChevronRight size={20} />
                            </Button>
                        )}

                        {currentStep === 5 && (
                            <a href={`https://api.whatsapp.com/send?phone=5511955562405&text=${encodeURIComponent(`🐾 *Novo Agendamento*\n\nPet: ${formData.petName} (${formData.petSpecies}, ${formData.petAge})\nServiço: ${servicesOptions.find(s => s.id === formData.service)?.label}\nData: ${formData.date} às ${formData.time}\nTutor: ${formData.ownerName}`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary whatsapp-btn" onClick={() => setShowConfetti(false)}>
                                ✅ ENVIAR VIA WHATSAPP AGORA
                            </a>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
}

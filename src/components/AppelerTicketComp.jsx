//cspell:disable
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BoutonClose from '../components/Boutclose';
import { useNavigate } from 'react-router-dom';

const AppelerTicketComp = () => {
    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [searchId, setSearchId] = useState('');
    const navigate = useNavigate();
    // Récupérer le token de l'agent connecté
    const getAuthHeaders = () => {
        const token = localStorage.getItem('agentToken');
        return {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };
    };

    const speak = (textFr, textEn) => {
        const synth = window.speechSynthesis;

        const speakNow = () => {
            const voices = synth.getVoices();

            // Voix masculine FR
            const frVoice = voices.find(v => v.lang.startsWith('fr') && v.name.toLowerCase().includes('homme')) ||
                voices.find(v => v.lang.startsWith('fr'));

            // Voix féminine EN
            const enVoice = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female')) ||
                voices.find(v => v.lang.startsWith('en'));

            const utterFr = new SpeechSynthesisUtterance(textFr);
            utterFr.voice = frVoice;
            utterFr.lang = 'fr-FR';
            utterFr.rate = 1.0;

            const utterEn = new SpeechSynthesisUtterance(textEn);
            utterEn.voice = enVoice;
            utterEn.lang = 'en-US';
            utterFr.rate = 1.0;

            synth.cancel();
            synth.speak(utterFr);
            synth.speak(utterEn);
        };

        if (synth.getVoices().length === 0) {
            synth.onvoiceschanged = () => speakNow();
        } else {
            speakNow();
        }
    };

    useEffect(() => {
        fetchTicketsEnAttente();
    }, []);

    const fetchTicketsEnAttente = async () => {
        try {
            const response = await axios.get('/api/tickets/statut/En-attente', getAuthHeaders());
            setTickets(response.data);
        } catch (error) {
            console.error('Erreur lors du chargement des tickets:', error);
        }
    };

    const callTicket = async () => {
        try {
            // Vérifier si l'agent est authentifié
            const token = localStorage.getItem('agentToken');
            if (!token) {
                setMessage("Vous devez être connecté pour appeler un ticket.");
                setShowPopup(true);
                navigate('/authentification');
                return;
            }

            // Récupérer les informations de l'agent connecté
            let agent;
            try {
                const agentResponse = await axios.get('/api/agent/me', getAuthHeaders());
                agent = agentResponse.data;
            } catch (agentError) {
                console.error('Erreur récupération agent:', agentError);
                setMessage("Erreur d'authentification. Veuillez vous reconnecter.");
                setShowPopup(true);
                localStorage.clear();
                navigate('/authentification');
                return;
            }

            // Appeler le ticket avec l'ID du guichet de l'agent
            const response = await axios.post('/api/tickets/appeler', {
                idGuichet: agent.idGuichet
            }, getAuthHeaders());

            const ticket = response.data.ticket;
            const ticketNum = ticket.numero;
            const guichetNum = ticket.guichet?.numeroGuichet ?? '—';
            const guichetNumTest = "G001";

            const messageFr = `Ticket numéro ${ticketNum}, veuillez vous diriger vers le guichet numéro ${guichetNumTest}.`;
            const messageEn = `Ticket number ${ticketNum}, please proceed to counter number ${guichetNumTest}.`;

            setMessage(messageFr);
            setMessage(messageEn);
            setShowPopup(true);

            // Broadcast le ticket
            await axios.post('http://localhost:8000/api/broadcast-ticket', {
                ticket: {
                    numero: ticketNum,
                    guichet: guichetNum,
                    message: messageFr
                }
            });

            speak(messageFr, messageEn);
            await fetchTicketsEnAttente();

        } catch (error) {
            console.error('Erreur complète:', error);
            if (error.response?.status === 401) {
                setMessage("Session expirée. Veuillez vous reconnecter.");
                localStorage.clear();
                navigate('/authentification');
            } else {
                setMessage("Erreur lors de l'appel du ticket: " + (error.response?.data?.message || 'Erreur serveur'));
            }
            setShowPopup(true);
        }
    };
    //http://localhost:8000/api/tickets/statut/En-attente
    const cancelTicket = async (id) => {
        try {
            await axios.patch(`/api/tickets/statut/En-attente`, {
                etat: 'En-attente'
            }, getAuthHeaders());

            await fetchTicketsEnAttente();
            const successMessage = `Ticket ${id} a été réintégré dans la file d'attente.`;
            setMessage(successMessage);
            setShowPopup(true);
        } catch (error) {
            console.error(error);
            setMessage("Impossible d'annuler l'appel du ticket.");
            setShowPopup(true);
        }
    };

    useEffect(() => {
        if (showPopup) {
            const timer = setTimeout(() => setShowPopup(false), 19000);
            return () => clearTimeout(timer);
        }
    }, [showPopup]);

    return (
        <div className="animate__animated animate__bounce animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <BoutonClose />

            <div className="container my-4">
                <h2 className="text-center mb-4" style={{ color: '#f57c00' }}>Appel des Tickets</h2>

                <div className="input-group mb-4">
                    <span className="input-group-text bg-orange text-white">
                        <i className="fas fa-search"></i>
                    </span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Rechercher un ticket par ID..."
                        value={searchId}
                        onChange={e => setSearchId(e.target.value)}
                    />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Tickets en attente: {tickets.length}</h5>
                    <button
                        className="btn btn-success"
                        onClick={callTicket}
                        disabled={tickets.length === 0}
                    >
                        {/* <i className="fas fa-bullhorn me-2"></i> */}
                        Appeler le prochain ticket
                    </button>
                </div>
            </div>

            <table className="table table-hover table-bordered text-center">
                <thead className="table-warning">
                    <tr>
                        <th scope="col">Numéro</th>
                        <th scope="col">Client</th>
                        <th scope="col">Motif</th>
                        <th scope="col">Heure d&apos;émission</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets
                        .filter(ticket =>
                            searchId.trim() === '' ||
                            ticket.idTicket.toString().includes(searchId.trim()) ||
                            ticket.numero.toLowerCase().includes(searchId.trim().toLowerCase())
                        )
                        .map(ticket => (
                            <tr key={ticket.idTicket}>
                                <td className="fw-bold">{ticket.numero}</td>
                                <td>{ticket.client?.nomClient ?? '—'}</td>
                                <td>{ticket.client?.motif ?? '—'}</td>
                                <td>{ticket.heureEmission ? new Date(ticket.heureEmission).toLocaleTimeString() : '—'}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => callTicket()}
                                    >
                                        {/* <i className="fas fa-bullhorn me-1"></i> */}
                                        Appeler
                                    </button>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>

            {showPopup && (
                <div
                    className="position-fixed top-50 start-50 translate-middle"
                    style={{
                        zIndex: 9999,
                        width: '600px',
                        borderRadius: '10px',
                        boxShadow: '0 0 20px rgba(0, 0, 0, 0.2)',
                        backgroundColor: '#fff',
                    }}
                >
                    <div
                        className="p-4 border-bottom fw-bold text-center"
                        style={{
                            fontSize: '1.6rem',
                            backgroundColor: '#FFA000',
                            borderTopLeftRadius: '10px',
                            borderTopRightRadius: '10px',
                            color: '#212121',
                        }}
                    >
                        Appel de ticket
                    </div>
                    <div className="p-4 text-center" style={{ color: '#212121', fontSize: '1.1rem' }}>
                        {message}
                    </div>
                    <div className="d-flex justify-content-center gap-4 pb-4">
                        <button
                            className="btn btn-outline-secondary px-4"
                            onClick={() => setShowPopup(false)}
                        >
                            Fermer
                        </button>
                        <button
                            className="btn text-white px-4"
                            style={{ backgroundColor: '#FB8C00' }}
                            onClick={() => {
                                const ticketId = parseInt(message.match(/Ticket numéro (\d+)/)?.[1]);
                                if (ticketId) cancelTicket(ticketId);
                            }}
                        >
                            Annuler
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppelerTicketComp;
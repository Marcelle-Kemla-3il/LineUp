//cspell:disable
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BoutonClose from '../components/Boutclose';

const TerminerTicketComp = () => {
    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [searchId, setSearchId] = useState('');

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

    useEffect(() => {
        fetchMesTicketsEnCours();
    }, []);

    const fetchMesTicketsEnCours = async () => {
        try {
            const response = await axios.get('/api/tickets/mes-tickets-en-cours', getAuthHeaders());
            setTickets(response.data);
        } catch (error) {
            console.error('Erreur lors du chargement des tickets:', error);
        }
    };

    const terminerTicket = async (ticketId) => {
        try {
            await axios.post(`/api/tickets/${ticketId}/terminer`, {}, getAuthHeaders());

            setMessage(`Ticket ${ticketId} terminé avec succès. Le guichet est maintenant libre.`);
            setShowPopup(true);

            await fetchMesTicketsEnCours(); // Rafraîchir la liste

        } catch (error) {
            console.error(error);
            setMessage("Erreur lors de la finalisation du ticket: " + (error.response?.data?.message || 'Erreur serveur'));
            setShowPopup(true);
        }
    };

    useEffect(() => {
        if (showPopup) {
            const timer = setTimeout(() => setShowPopup(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [showPopup]);

    return (
        <div className="animate__animated animate__bounce animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <BoutonClose />

            <div className="container my-4">
                <h2 className="text-center mb-4" style={{ color: '#f57c00' }}>Finalisation des Tickets</h2>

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
                    <h5>Mes tickets en cours: {tickets.length}</h5>
                </div>
            </div>

            <table className="table table-hover table-bordered text-center">
                <thead className="table-warning">
                    <tr>
                        <th scope="col">Numéro</th>
                        <th scope="col">Client</th>
                        <th scope="col">Motif</th>
                        <th scope="col">Heure d&apos;appel</th>
                        <th scope="col">Guichet</th>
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
                                <td>{ticket.dateAppel ? new Date(ticket.dateAppel).toLocaleTimeString() : '—'}</td>
                                <td>{ticket.guichet?.numeroGuichet ?? '—'}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => terminerTicket(ticket.idTicket)}
                                    >
                                        <i className="fas fa-check me-1"></i>
                                        Terminer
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
                        width: '500px',
                        borderRadius: '10px',
                        boxShadow: '0 0 20px rgba(0, 0, 0, 0.2)',
                        backgroundColor: '#fff',
                    }}
                >
                    <div
                        className="p-4 border-bottom fw-bold text-center"
                        style={{
                            fontSize: '1.4rem',
                            backgroundColor: '#4CAF50',
                            borderTopLeftRadius: '10px',
                            borderTopRightRadius: '10px',
                            color: '#fff',
                        }}
                    >
                        Ticket Terminé
                    </div>
                    <div className="p-4 text-center" style={{ color: '#212121', fontSize: '1.1rem' }}>
                        {message}
                    </div>
                    <div className="d-flex justify-content-center pb-4">
                        <button
                            className="btn btn-success px-4"
                            onClick={() => setShowPopup(false)}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TerminerTicketComp;
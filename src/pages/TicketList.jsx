//cspell:disable
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TicketList = () => {
    const { status } = useParams();
    const navigate = useNavigate();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTickets();
    }, [status]);

    const fetchTickets = async () => {
        try {
            const token = localStorage.getItem('agentToken');
            const response = await axios.get(`/api/tickets/agent/${status}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTickets(response.data.tickets);
        } catch (error) {
            console.error('Erreur lors du chargement des tickets:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            'en-cours': 'warning',
            'en-attente': 'info',
            'termines': 'success',
            'annules': 'danger'
        };
        return colors[status] || 'secondary';
    };

    const getStatusText = (status) => {
        const texts = {
            'en-cours': 'En Cours',
            'en-attente': 'En Attente',
            'termines': 'Terminés',
            'annules': 'Annulés'
        };
        return texts[status] || status;
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <button 
                    className="btn btn-secondary"
                    onClick={() => navigate('/dashboard')}
                >
                    ← Retour au Dashboard
                </button>
                <h2 className="text-center">Tickets {getStatusText(status)}</h2>
                <div></div> {/* Pour l'alignement */}
            </div>

            <div className="row">
                {tickets.length === 0 ? (
                    <div className="col-12 text-center">
                        <p className="text-muted">Aucun ticket {getStatusText(status).toLowerCase()}</p>
                    </div>
                ) : (
                    tickets.map(ticket => (
                        <div key={ticket.id} className="col-md-6 col-lg-4 mb-3">
                            <div className={`card border-${getStatusColor(status)}`}>
                                <div className="card-body">
                                    <h5 className="card-title">Ticket #{ticket.numero}</h5>
                                    <p className="card-text">
                                        <strong>Client:</strong> {ticket.client_nom}<br/>
                                        <strong>Motif:</strong> {ticket.motif}<br/>
                                        <strong>Créé le:</strong> {new Date(ticket.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TicketList;
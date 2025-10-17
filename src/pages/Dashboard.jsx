//cspell:disable
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const agentName = localStorage.getItem('agentName');

    const handleLogout = () => {
        localStorage.removeItem('agentToken');
        localStorage.removeItem('agentName');
        localStorage.removeItem('agentId');
        navigate('/authentification');
    };

    const handleTicketList = (status) => {
        navigate(`/tickets/${status}`);
    };

    return (
        <div className="container-fluid">
            {/* Header */}
            <div className="row bg-primary text-white py-3">
                <div className="col text-center">
                    <h2>Bienvenue {agentName}</h2>
                </div>
                <div className="col-auto">
                    <button
                        className="btn btn-outline-light"
                        onClick={handleLogout}
                    >
                        Se déconnecter
                    </button>
                </div>
            </div>

            {/* Boutons d'actions */}
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <button
                                    className="btn btn-warning w-100 py-3"
                                    onClick={() => handleTicketList('en-cours')}
                                >
                                    <i className="bi bi-clock me-2"></i>
                                    Tickets en Cours
                                </button>
                            </div>
                            <div className="col-md-6">
                                <button
                                    className="btn btn-info w-100 py-3"
                                    onClick={() => handleTicketList('appelerTicket')}
                                >
                                    <i className="bi bi-hourglass-split me-2"></i>
                                    Tickets en Attente
                                </button>
                            </div>
                            <div className="col-md-6">
                                <button
                                    className="btn btn-success w-100 py-3"
                                    onClick={() => handleTicketList('termines')}
                                >
                                    <i className="bi bi-check-circle me-2"></i>
                                    Tickets Terminés
                                </button>
                            </div>
                            <div className="col-md-6">
                                <button
                                    className="btn btn-danger w-100 py-3"
                                    onClick={() => handleTicketList('annules')}
                                >
                                    <i className="bi bi-x-circle me-2"></i>
                                    Tickets Annulés
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-md-6">
                <button
                    className="btn btn-success w-100 py-3"
                    onClick={() => navigate('/terminer-tickets')}
                >
                    <i className="bi bi-check-circle me-2"></i>
                    Terminer les Tickets
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
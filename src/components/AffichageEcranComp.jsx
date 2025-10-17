/* eslint-disable no-unused-vars */
//cspell:disable
import React, { useEffect, useState } from 'react';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import 'animate.css';
import echo from '../echo.mjs';

import Texte3 from '../components/Texte3';
import TicketBroadcastListener from '../components/TicketBroadcastListener';


const   AffichageEcranComp = () => {


    window.Pusher = Pusher;

    const [ticketsCours, setTicketsCours] = useState([]);
    const [ticketsAttente, setTicketsAttente] = useState([]);
    const [popupTicket, setPopupTicket] = useState(null);
    const [highlightedId, setHighlightedId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');


    const fetchTickets = async () => {
        try {
            const [resCours, resAttente] = await Promise.all([
                fetch('/api/tickets/statut/En-cours'),
                fetch('/api/tickets/statut/En-attente'),
            ]);

            const dataCours = await resCours.json();
            const dataAttente = await resAttente.json();

            setTicketsCours(dataCours);
            setTicketsAttente(dataAttente);
        } catch (err) {
            console.error('Erreur chargement:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
        const interval = setInterval(() => {
            fetchTickets();
            setCurrentDateTime(new Date());
        }, 2000);

        <button
            style={{ display: 'none' }}
            onClick={() => window.speechSynthesis.resume()}
        >
            Activer AudioContext
        </button>


        echo.channel('tickets').listen('TicketCalled', (e) => {
            setPopupTicket(e.ticket);
            setHighlightedId(e.ticket.idTicket);

            const msgFr = `Ticket numéro ${e.ticket.numero}, veuillez vous diriger vers le guichet numéro ${e.ticket.guichet}.`;
            const msgEn = `Ticket number ${e.ticket.numero}, please proceed to counter number ${e.ticket.guichet}.`;

            setPopupMessage(msgFr);
            setShowPopup(true);
            speak(msgFr, msgEn);

            setTimeout(() => setPopupTicket(null), 5000);
            setTimeout(() => setHighlightedId(null), 5000);
            fetchTickets();
            console.log('[Echo] Événement reçu ', e);

        });



        return () => {
            echo.leave('tickets');
            clearInterval(interval);
        };
    }, []);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" />
            </div>
        );
    }
    const speak = (fr, en) => {
        const synth = window.speechSynthesis;

        const speakNow = () => {
            const voices = synth.getVoices();
            const frVoice = voices.find(v => v.lang.startsWith('fr')) || voices[0];
            const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];

            const utterFr = new SpeechSynthesisUtterance(fr);
            utterFr.voice = frVoice;
            utterFr.lang = 'fr-FR';
            utterFr.rate = 1.5;

            const utterEn = new SpeechSynthesisUtterance(en);
            utterEn.voice = enVoice;
            utterEn.lang = 'en-US';
            utterEn.rate = 1.5;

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
    const cancelTicket = async (id) => {
        try {
            await fetch(`/api/tickets/${id}/etat`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ etat: 'En-attente' }),
            });

            await fetchTickets();
            setPopupMessage(` Ticket ${id} a été réintégré dans la file d’attente.`);
        } catch (error) {
            console.error(error);
            setPopupMessage(" Impossible d’annuler l’appel du ticket.");
        }
    };

    return (
        <div className="container-fluid py-4 bg-white" style={{ minHeight: '100vh' }}>
          
            <Texte3 />

            <div className="row g-3">
                {/*  Colonne En-attente */}
                <div className="col-12 col-md-3 col-lg-2 px-2">
                    <div className="bg-light border p-2 rounded h-100">
                        <h5 className="text-center text-secondary">En attente</h5>
                        <table className="table table-sm table-hover mt-2">
                            <thead className="table-warning">
                                <tr>
                                    <th>Ticket</th>
                                    <th style={{ fontSize: '0.75rem' }}>Heure</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ticketsAttente.map((t) => (
                                    <tr key={t.idTicket}>
                                        <td className="fw-bold">{t.numero}</td>
                                        <td style={{ fontSize: '0.75rem' }}>{new Date(t.created_at).toLocaleTimeString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/*  Colonne En-cours */}
                <div className="col-12 col-md-9 col-lg-10 px-2">
                    <p className="text-center mt-2">
                        <strong>{currentDateTime.toLocaleDateString()} {currentDateTime.toLocaleTimeString()}</strong>
                    </p>
                    <p className="text-center fs-5">
                        Total en cours : <strong>{ticketsCours.length}</strong>
                    </p>

                    <div className="d-flex flex-wrap" style={{ gap: '1rem' }}>
                        {ticketsCours.map((ticket) => (
                            <div
                                key={ticket.idTicket}
                                className={`border rounded shadow p-3 text-center animate__animated animate__fadeIn ${highlightedId === ticket.idTicket
                                    ? 'bg-warning bg-opacity-50 border-warning'
                                    : 'bg-light border-success'
                                    }`}
                                style={{
                                    width: '13.33%',
                                    height: '200px',
                                    minWidth: '160px',
                                    maxWidth: '240px',
                                    flexGrow: 1,
                                    transition: 'transform 0.3s ease',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
                            >
                                <h5 className="fw-bold" style={{ color: '#F15927' }}>{ticket.numero}</h5>
                                <p className="mb-1">
                                    <strong>Guichet:</strong> {ticket.guichet?.numeroGuichet ?? '—'}
                                </p>
                                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                                    <strong>Heure:</strong> {ticket.heureEmission ?? new Date(ticket.created_at).toLocaleTimeString()}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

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
                        {popupMessage}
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
                                const ticketId = parseInt(popupMessage.match(/Ticket numéro (\d+)/)?.[1]);
                                if (ticketId) cancelTicket(ticketId);
                            }}
                        >
                            Annuler
                        </button>
                    </div>
                </div>
            )}

            {popupTicket && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center animate__animated animate__zoomIn"
                    style={{
                        backgroundColor: 'rgba(255, 193, 7, 0.9)',
                        zIndex: 1050,
                        fontSize: '2.5rem',
                        fontWeight: 'bold',
                        color: '#212121',
                        textAlign: 'center',
                    }}
                >
                    Nouveau ticket <span className="text-danger">#{popupTicket.numero}</span>
                    <br />
                    Guichet <span className="text-primary">{popupTicket.guichet?.numeroGuichet ?? '—'}</span>
                </div>
            )}
            <TicketBroadcastListener />

        </div>

    );
};



export default AffichageEcranComp;
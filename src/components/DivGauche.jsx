//cspell:disable
import React, { useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useNavigate } from 'react-router-dom';

const DivGauche = () => {
    const [formData, setFormData] = useState({
        nomClient: '',
        sexe: 'Masculin',
        motif: '',
        contact: '',
        situation: 'Aucune',
        idAgent: '',
        heureArrivee: '',
    });

    const [ticketInfo, setTicketInfo] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleHeureClick = () => {
        const now = new Date();
        const heure = now.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
        setFormData((prev) => ({ ...prev, heureArrivee: heure }));
    };
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/clients', formData);
            setTicketInfo({
                nomClient: response.data.client.nomClient,
                heureArrivee: formData.heureArrivee,
                numero: response.data.ticket.numero,
                motif: response.data.client.motif,
            });

            navigate(`/ticket/${response.data.ticket.idTicket}`, { state: { ticket: response.data.ticket, client: response.data.client, heureArrivee: formData.heureArrivee } });

        } catch (error) {
            alert('Erreur lors de la création du ticket.');
            console.error(error);
        }
    };



    const handlePrint = () => {
        if (!ticketInfo) return;

        const doc = new jsPDF();
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor('#f57c00');
        doc.text('TICKET CLIENT', 70, 20);

        doc.setFontSize(12);
        doc.setTextColor('#000000');
        doc.autoTable({
            startY: 30,
            theme: 'grid',
            head: [['Champ', 'Valeur']],
            body: [
                ['Nom', ticketInfo.nomClient],
                ['Heure d\'arrivée', ticketInfo.heureArrivee],
                ['Numéro de ticket', ticketInfo.numero],
                ['Motif', ticketInfo.motif],
            ],
            styles: {
                halign: 'left',
                valign: 'middle',
                fontSize: 11,
            },
            headStyles: {
                fillColor: [245, 124, 0],
                textColor: 255,
            },
        });

          doc.save(`ticket_${ticketInfo.numero}.pdf`);
        //doc.output('dataurlnewwindow');
//        doc.autoPrint();
//        window.open(doc.output('bloburl'), '_blank');
       


    };


    return (
        <div className="ticket-form-container container mt-4">
            <h2><center>Créer un client</center></h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input
                        type="text"
                        name="nomClient"
                        className="form-control"
                        placeholder="Nom du client"
                        value={formData.nomClient}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <select
                        name="sexe"
                        className="form-select"
                        value={formData.sexe}
                        onChange={handleChange}
                    >
                        <option value="Masculin">Masculin</option>
                        <option value="Feminin">Féminin</option>
                    </select>
                </div>
                <div className="mb-3">
                    <input
                        type="text"
                        name="motif"
                        className="form-control"
                        placeholder="Motif"
                        value={formData.motif}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <input
                        type="text"
                        name="contact"
                        className="form-control"
                        placeholder="Contact"
                        value={formData.contact}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <select
                        name="situation"
                        className="form-select"
                        value={formData.situation}
                        onChange={handleChange}
                    >
                        <option value="Aucune">Aucune</option>
                        <option value="Personne_agee">Personne âgée</option>
                        <option value="Femme_enceinte">Femme enceinte</option>
                    </select>
                </div>
                <div className="mb-3">
                    <input
                        type="text"
                        name="idAgent"
                        className="form-control"
                        placeholder="ID Agent (optionnel)"
                        value={formData.idAgent}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <input
                        type="text"
                        name="heureArrivee"
                        className="form-control"
                        placeholder="Heure d'arrivée"
                        value={formData.heureArrivee}
                        onClick={handleHeureClick}
                        readOnly
                        required
                    />
                </div>
                <button type="submit" className="btn btn-orange w-100">
                    Créer le ticket
                </button>
            </form>

            {ticketInfo && (
                <div className="ticket-popup">
                    <h3>Ticket Créé</h3>
                    <p><strong>Nom:</strong> {ticketInfo.nomClient}</p>
                    <p><strong>Heure d&apos;arrivée:</strong> {ticketInfo.heureArrivee}</p>
                    <p><strong>Numéro:</strong> {ticketInfo.numero}</p>
                    <p><strong>Motif:</strong> {ticketInfo.motif}</p>
                    <button onClick={handlePrint} className="btn btn-print w-100">
                        Imprimer le ticket
                    </button>
                    
                </div>
            )}
        </div>
    );
};

export default DivGauche;

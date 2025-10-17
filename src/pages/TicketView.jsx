



//cspell:disable
// TicketView.jsx
import React, { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import jsPDF from 'jspdf';
import { QRCodeCanvas } from 'qrcode.react';

const TicketView = () => {
    const { state } = useLocation();
    const { ticket, client, heureArrivee } = state || {};
    const qrCodeRef = useRef(null);

    if (!ticket || !client) return <p>Ticket introuvable.</p>;

    const handlePrintPDF = () => {
        const doc = new jsPDF();

        // En-tête
        doc.setFontSize(18);
        doc.setTextColor('#f57c00');
        doc.text('TICKET CLIENT', 70, 20);

        // Informations du ticket (sans autoTable)
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);

        let yPosition = 40;

        // En-tête du tableau
        doc.setFillColor(245, 124, 0);
        doc.rect(20, yPosition, 170, 10, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text('Champ', 25, yPosition + 7);
        doc.text('Valeur', 110, yPosition + 7);

        yPosition += 15;
        doc.setTextColor(0, 0, 0);

        // Lignes du tableau
        const rows = [
            ['Nom', client.nomClient],
            ['Heure d\'arrivée', heureArrivee],
            ['Numéro de ticket', ticket.numero],
            ['Motif', client.motif],
        ];

        rows.forEach(([label, value], index) => {
            const y = yPosition + (index * 10);
            doc.text(label, 25, y);
            doc.text(value, 110, y);

            // Ligne séparatrice
            if (index < rows.length - 1) {
                doc.setDrawColor(200, 200, 200);
                doc.line(20, y + 5, 190, y + 5);
            }
        });

        yPosition += (rows.length * 10) + 15;

        // QR Code
        if (qrCodeRef.current) {
            try {
                const canvas = qrCodeRef.current;
                const qrDataURL = canvas.toDataURL('image/png');
                doc.addImage(qrDataURL, 'PNG', 70, yPosition, 60, 60);
                doc.setFontSize(10);
                doc.text(`Ticket: ${ticket.numero}`, 75, yPosition + 70);
            } catch (error) {
                console.error('Erreur avec le QR code:', error);
            }
        }

        doc.save(`ticket_${ticket.numero}.pdf`);
    };

    const qrValue = `Ticket: ${ticket.numero}\nNom: ${client.nomClient}\nMotif: ${client.motif}\nHeure: ${heureArrivee}`;

    return (
        <center>
            <div className="container mt-5 text-center">
                <h2 style={{ color: '#f57c00' }}>Ticket #{ticket.numero}</h2>
                <div className="card shadow-sm p-4 mb-4">
                    <p><strong>Nom:</strong> {client.nomClient}</p>
                    <p><strong>Heure d&apos;arrivée:</strong> {heureArrivee}</p>
                    <p><strong>Motif:</strong> {client.motif}</p>
                </div>

                <div className="mb-4">
                    <QRCodeCanvas
                        ref={qrCodeRef}
                        value={qrValue}
                        size={128}
                        includeMargin
                        style={{ border: '1px solid #ddd', padding: '10px', backgroundColor: 'white' }}
                    />
                </div>

                <button className="btn btn-dark mt-3" onClick={handlePrintPDF}>
                    Télécharger le PDF
                </button>
            </div>
        </center>

    );
};

export default TicketView;


//cspell:disable
// TicketView.jsx
// import React, { useRef } from 'react';
// import { useLocation } from 'react-router-dom';
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';
// import { QRCodeCanvas } from 'qrcode.react';

// const TicketView = () => {
//     const { state } = useLocation();
//     const { ticket, client, heureArrivee } = state || {};
//     const qrCodeRef = useRef(null);

//     if (!ticket || !client) return <p>Ticket introuvable.</p>;

//     const handlePrintPDF = async () => {
//         const doc = new jsPDF();

//         // En-tête
//         doc.setFontSize(18);
//         doc.setTextColor('#f57c00');
//         doc.text('TICKET CLIENT', 70, 20);

//         // Informations du ticket
//         doc.setFontSize(12);
//         doc.setTextColor('#000000');
//         doc.autoTable({
//             startY: 30,
//             head: [['Champ', 'Valeur']],
//             body: [
//                 ['Nom', client.nomClient],
//                 ['Heure d\'arrivée', heureArrivee],
//                 ['Numéro de ticket', ticket.numero],
//                 ['Motif', client.motif],
//             ],
//             styles: {
//                 fontSize: 11,
//                 cellPadding: 3,
//             },
//             headStyles: {
//                 fillColor: [245, 124, 0],
//                 textColor: 255,
//             },
//         });

//         // QR Code - Attendre que le canvas soit prêt
//         if (qrCodeRef.current) {
//             try {
//                 // Convertir le canvas en image
//                 const canvas = qrCodeRef.current;
//                 const qrDataURL = canvas.toDataURL('image/png');

//                 // Calculer la position Y après le tableau
//                 const finalY = doc.lastAutoTable.finalY + 10;

//                 // Ajouter le QR code au PDF
//                 doc.addImage(qrDataURL, 'PNG', 70, finalY, 60, 60);

//                 // Ajouter un texte sous le QR code
//                 doc.setFontSize(10);
//                 doc.text(`Ticket: ${ticket.numero}`, 75, finalY + 70);

//             } catch (error) {
//                 console.error('Erreur avec le QR code:', error);
//             }
//         }

//         // Sauvegarder le PDF
//         doc.save(`ticket_${ticket.numero}.pdf`);
//     };

//     const qrValue = `Ticket: ${ticket.numero}\nNom: ${client.nomClient}\nMotif: ${client.motif}\nHeure: ${heureArrivee}`;

//     return (
//         <div className="container mt-5 text-center">
//             <h2 style={{ color: '#f57c00' }}>Ticket #{ticket.numero}</h2>
//             <div className="card shadow-sm p-4 mb-4">
//                 <p><strong>Nom:</strong> {client.nomClient}</p>
//                 <p><strong>Heure d&apos;arrivée:</strong> {heureArrivee}</p>
//                 <p><strong>Motif:</strong> {client.motif}</p>
//             </div>

//             {/* QR Code avec ref pour l'export PDF */}
//             <div className="mb-4">
//                 <QRCodeCanvas
//                     ref={qrCodeRef}
//                     value={qrValue}
//                     size={128}
//                     includeMargin
//                     style={{ border: '1px solid #ddd', padding: '10px', backgroundColor: 'white' }}
//                 />
//             </div>

//             <button className="btn btn-dark mt-3" onClick={handlePrintPDF}>
//                 Télécharger le PDF
//             </button>
//         </div>
//     );
// };

// export default TicketView;
// //cspell:disable
// // TicketView.jsx
// import React from 'react';
// import { useLocation } from 'react-router-dom';
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';
// import { QRCodeSVG } from 'qrcode.react'; // ✅ Correction ici

// const TicketView = () => {
//     const { state } = useLocation();
//     const { ticket, client, heureArrivee } = state || {};

//     if (!ticket || !client) return <p>Ticket introuvable.</p>;

//     const handlePrintPDF = () => {
//         const doc = new jsPDF();
//         doc.setFontSize(18);
//         doc.setTextColor('#f57c00');
//         doc.text('TICKET CLIENT', 70, 20);

//         doc.setFontSize(12);
//         doc.setTextColor('#000000');
//         doc.autoTable({
//             startY: 30,
//             head: [['Champ', 'Valeur']],
//             body: [
//                 ['Nom', client.nomClient],
//                 ['Heure d\'arrivée', heureArrivee],
//                 ['Numéro de ticket', ticket.numero],
//                 ['Motif', client.motif],
//             ],
//         });

//         const qrData = `Ticket: ${ticket.numero}\nNom: ${client.nomClient}\nMotif: ${client.motif}`;

//         // Récupérer l'élément SVG du QR code
//         const svgElement = document.getElementById('qr-code-visible');
//         const svgData = new XMLSerializer().serializeToString(svgElement);
//         const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
//         const url = URL.createObjectURL(svgBlob);

//         // Ajouter l'image au PDF
//         doc.addImage(url, 'SVG', 70, doc.lastAutoTable.finalY + 10, 60, 60);

//         // Nettoyer l'URL
//         URL.revokeObjectURL(url);

//         doc.save(`ticket_${ticket.numero}.pdf`);
//     };

//     return (
//         <div className="container mt-5 text-center">
//             <h2 style={{ color: '#f57c00' }}>Ticket #{ticket.numero}</h2>
//             <p><strong>Nom:</strong> {client.nomClient}</p>
//             <p><strong>Heure d&apos;arrivée:</strong> {heureArrivee}</p>
//             <p><strong>Motif:</strong> {client.motif}</p>

//             <QRCodeSVG
//                 value={`Ticket: ${ticket.numero}\nNom: ${client.nomClient}\nMotif: ${client.motif}`}
//                 size={128}
//                 id="qr-code-visible"
//                 includeMargin
//             />

//             <br />
//             <button className="btn btn-dark mt-3" onClick={handlePrintPDF}>
//                 Imprimer le ticket
//             </button>
//         </div>
//     );
// };

// export default TicketView;
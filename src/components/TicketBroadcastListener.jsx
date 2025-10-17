//cspell:disable
/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useState } from 'react';
import echo from '../echo.mjs';// ajuste le chemin si besoin
import useSound from 'use-sound';
import alertSound from '../assets/sounds/Notification-alert-melody.mp3';

const TicketBroadcastListener = () => {
    const [message, setMessage] = useState('');
    const [visible, setVisible] = useState(false);
    const [play] = useSound(alertSound);

    //  Fonction pour lire en FR/EN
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

            synth.cancel(); // stop current speech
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
        const channel = echo.channel('tickets');

        channel.listen('.TicketCalled', (e) => {
            // eslint-disable-next-line no-unused-vars
            const { numero, guichet, message } = e.ticket;

            const msgFr = `Ticket numéro ${numero}, veuillez vous diriger vers le guichet numéro ${guichet}.`;
            const msgEn = `Ticket number ${numero}, please proceed to counter number ${guichet}.`;

            setMessage(msgFr); // pour affichage
            play();            // effet sonore
            speak(msgFr, msgEn); // synthèse vocale
            setVisible(true);
        });

        return () => channel.stopListening('.TicketCalled');
    }, [play]);

    useEffect(() => {
        if (visible) {
            const t = setTimeout(() => setVisible(false), 15000);
            return () => clearTimeout(t);
        }
    }, [visible]);

    if (!visible) return null;

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center animate__animated animate__fadeIn"
            style={{
                backgroundColor: 'rgba(255, 193, 7, 0.9)',
                zIndex: 9999,
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#212121',
                textAlign: 'center',
            }}
        >
            <div>
                <div> {message}</div>
            </div>
        </div>
    );
};

export default TicketBroadcastListener;

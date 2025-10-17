//cspell:disable
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PriseRdvBtn = () => {
    const navigate = useNavigate();
    const handleObtenirTicket = () => {
        navigate("/obtenir-ticket");
    };
    return (
        <div>
            <center>
                <button type="button" className="priserdv" onClick={handleObtenirTicket}><h5>Obtenir un ticket</h5></button>
            </center>
        </div>
    );
};

export default PriseRdvBtn;
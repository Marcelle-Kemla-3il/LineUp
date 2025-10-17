//cspell:disable
import React from 'react';
import Bouton from '../components/Bouton';
import Footer from '../components/Footer';
import Divgauche from '../components/DivGauche';
import AppBar from '../components/AppBar';

const ObtenirTicket = () => {
    return (
        <div className="animate__animated animate__bounce  animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <AppBar/>
            <Bouton />
            <Divgauche />
            <Footer />
        </div>
    );
};

export default ObtenirTicket;
/* eslint-disable react/react-in-jsx-scope */
import { NavLink } from "react-router-dom";
import AppBar from "../components/AppBar";
import Bouton from "../components/Bouton";
import Footer from "../components/Footer";
import Presentation from "../components/Presentation";
import PriseRdvBtn from "../components/PriseRdvBtn";
import Texte from "../components/Texte";



//cspell:disable
const Acceuil = () => {
    return (
        <div style={{ height: '120vh', width: '100vw', overflowX: 'hidden' }}>
            <AppBar />
            <Bouton />
            <Texte />
            <Presentation />
            <PriseRdvBtn />
            <NavLink
                to="/login2"
                className={(nav) => (nav.isActive ? "nav-active text-orange" : "text-orange")}
            >
                <i className="fas fa-tools me-2"></i>Service de maintenance
            </NavLink>


            <Footer />
        </div>
    );
};
export default Acceuil;
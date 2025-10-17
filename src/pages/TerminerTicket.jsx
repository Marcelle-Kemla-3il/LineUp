//cspell:disable
import AppBar from "../components/AppBar";
import Bouton from "../components/Bouton";
import Footer from "../components/Footer";
import TerminerTicketComp from "../components/TerminerTicketComp";

/* eslint-disable react/react-in-jsx-scope */
const TerminerTicket = ()=>{
return(
    <div className="animate__animated animate__bounce  animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <AppBar/>
            <Bouton />
            <TerminerTicketComp/>
            <Footer />
        </div>
);
};
export default TerminerTicket
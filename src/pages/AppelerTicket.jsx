//cspell:disable
/* eslint-disable react/react-in-jsx-scope */
import AppBar from "../components/AppBar";
import AppelerTicketComp from "../components/AppelerTicketComp";
import Footer from "../components/Footer";

const AppelerTicket = () => {

    return (
        <div className="animate__animated animate__bounce  animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <AppBar />
            <AppelerTicketComp />
            <Footer />
        </div>
    );
};
export default AppelerTicket
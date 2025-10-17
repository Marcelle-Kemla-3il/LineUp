/* eslint-disable react/react-in-jsx-scope */
import AppBar from "../components/AppBar";
import AuthentificationComp from "../components/AuthentificationComp";
import Footer from "../components/Footer";

//cspell:disable
const Authentification = ()=>{
    return(
                <div className="animate__animated animate__bounce  animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>

        <AppBar/>
        <AuthentificationComp/>
        <Footer/>

        </div>
    );
};
export default Authentification;
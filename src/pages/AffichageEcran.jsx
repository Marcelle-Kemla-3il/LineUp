/* eslint-disable react/react-in-jsx-scope */
//cspell:disable
import AffichageEcranComp from "../components/AffichageEcranComp";
import AppBar from "../components/AppBar";
import Bouton from "../components/Bouton";

//cspell:disable
const AffichageEcran = () => {
    return (
        <div className="animate__animated animate__bounce  animate__delay-2s" style={{ height: '100vh', width: '100vw', overflowX: 'hidden' }}>
            <AppBar />
            <Bouton />
            <AffichageEcranComp />
          
        </div>
    );
};
export default AffichageEcran;
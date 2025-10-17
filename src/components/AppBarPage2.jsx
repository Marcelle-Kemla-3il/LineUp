//cspell:disable
import React from "react";
import { useNavigate } from "react-router-dom";

const AppBarpage2 = () => {
    const navigate = useNavigate();
    return (
        <div className="appbar">
            <header>
                <div className="logo2">
                    <i className="fa-solid fa-circle-arrow-left fa-1x"
                        onClick={() => navigate(-1)}
                    >
                    </i>       BIENVENUE DANS VOTRE BANQUE CREDIT MUTUEL
                </div>
                <h6>AGENCE DE LIMOGES</h6>
            </header>
        </div>
    );
};

export default AppBarpage2;

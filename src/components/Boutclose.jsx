//cspell:disable
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BoutonClose = () => {
    useEffect(() => {

    }, []);
    const navigate = useNavigate();


    const boutClose = () => {
        navigate("/terminer");
    };

    return (
        <div className="contenant">
            <div className="bouton-gauche">
                <button
                    type="button"
                    className="btn btn-secondary anim"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    data-bs-title="En savoir plus"
                >
                    En savoir plus
                </button>
                <button
                    type="button"
                    className="btn btn-secondary anim"
                    data-bs-toggle="tooltip"
                    data-bs-placement="right"
                    data-bs-title="FAQs"
                >
                    FAQs
                </button>
                <button
                    type="button"
                    className="btn btn-secondary anim"
                    data-bs-toggle="tooltip"
                    data-bs-placement="bottom"
                    data-bs-title="A propos des développeurs"
                >
                    A propos des développeurs
                </button>
            </div>

            <div className="bouton-droite">
                <button
                    type="button"
                    className="btn btn-secondary anim"
                    data-bs-toggle="tooltip"
                    data-bs-placement="left"
                    data-bs-title="Se connecter"
                    onClick={boutClose}
                >
                    Terminer les tickets
                </button>
            </div>
        </div>
    );
};

export default BoutonClose;

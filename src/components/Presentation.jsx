//cspell:disable
import React from "react";
import img1 from "../assets/img/img_acc_1.jpg";
import img2 from "../assets/img/img_acc_2.jpg";
import img3 from "../assets/img/img_acc_3.jpg";



const Presentation = () => {
  return (

    <div className="presentation" style={{ width: '200vw', overflowX: 'hidden' }}>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        <div className="col">
          <div className="card h-100">
            <img src={img1} alt="Image acceuil" className="card-img-top" />

            <div className="card-body">
              <h5 className="card-title">ZenWait, son service d&apos;accueil</h5>
              <p className="card-text">
                Choisissez ZenWait pour un service plus fluide, un accueil plus humain
              </p>
            </div>
          </div>
        </div>
        <div className="col">

          <div className="card h-100 ">

            <img
              src={img2}
              alt="logo réact"
              className="card-img-top"
            />
            <div className="card-body">
              <h5 className="card-title">A qui le tour?</h5>
              <p className="card-text">Gérer votre ordre de passage sans stress, sans bousculade</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100">
            <img
              src={img3}
              alt="logo réact"
              className="card-img-top"
            />
            <div className="card-body">
              <h5 className="card-title">Save your time</h5>
              <p className="card-text">
                Keep wating without wasting your time due to traffic jams
              </p>
            </div>
          </div>
        </div>
      
      </div>
    </div>
  );
};

export default Presentation;

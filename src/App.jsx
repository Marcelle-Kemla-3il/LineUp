//cspell:disable
/* eslint-disable react/react-in-jsx-scope */
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Acceuil from "./pages/Acceuil";
import ObtenirTicket from "./pages/ObtenirTicket";
import TicketView from "./pages/TicketView";
import Authentification from "./pages/Authentification";
import Dashboard from "./pages/DashBoard";
import TicketList from "./pages/TicketList";
import AppelerTicket from "./pages/AppelerTicket";
import TerminerTicket from "./pages/TerminerTicket";
import AffichageEcran from "./pages/AffichageEcran";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/acceuil' element={<Acceuil />}></Route>
        <Route path='/obtenir-ticket' element={<ObtenirTicket />}></Route>
        <Route path="/ticket/:id" element={<TicketView />} />
        <Route path="/authentification" element={<Authentification />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tickets/:status" element={<TicketList />} />
        <Route path="/appelerTicket" element={<AppelerTicket />}></Route>
        <Route path="/terminer-tickets" element={<TerminerTicket />} ></Route>
        <Route path="/encranEnSalle" element={<AffichageEcran />}></Route>
      </Routes>
    </BrowserRouter>
  );
};
export default App;
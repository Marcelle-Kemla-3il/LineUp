/* eslint-disable react/react-in-jsx-scope */
//cspell:disable
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthentificationComp = () => {
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setLoading(true);
        
        try {
            const response = await axios.post('http://localhost:8000/api/login', {
                email,
                password: motDePasse,
            });

            console.log('Réponse complète:', response.data); // Debug

            if (response.data.success) {
                const agent = response.data.agent;
                const token = response.data.token;
                
                // Stocker les informations de manière sécurisée
                localStorage.setItem('agentToken', token);
                localStorage.setItem('agentName', agent.nomAgent);
                localStorage.setItem('agentId', agent.id);
                localStorage.setItem('agentGuichet', agent.idGuichet);
                
                console.log('Token stocké:', token); // Debug
                console.log('Agent:', agent); // Debug
                
                // Rediriger vers le dashboard
                navigate('/dashboard');
            } else {
                setErreur(response.data.message || 'Erreur de connexion');
            }
        } catch (error) {
            console.error('Erreur complète:', error);
            
            if (error.response?.data?.message) {
                setErreur(error.response.data.message);
            } else if (error.response?.status === 401) {
                setErreur('Email ou mot de passe incorrect');
            } else {
                setErreur("Erreur serveur ou réseau. Vérifiez votre connexion.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5 auth-form">
            <h2 className="text-center text-orange mb-4">Authentification Agent</h2>
            <form onSubmit={handleSubmit} className="p-4 rounded shadow bg-light">
                <div className="mb-3">
                    <label className="form-label">Adresse mail</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        disabled={loading}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Mot de passe</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        value={motDePasse} 
                        onChange={(e) => setMotDePasse(e.target.value)} 
                        required 
                        disabled={loading}
                    />
                </div>
                {erreur && <div className="alert alert-danger">{erreur}</div>}
                <button 
                    type="submit" 
                    className="btn btn-orange w-100"
                    disabled={loading}
                >
                    {loading ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>
        </div>
    );
};

export default AuthentificationComp;
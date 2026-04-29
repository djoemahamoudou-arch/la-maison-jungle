// Import de `StrictMode` depuis React.
// Cet outil aide a detecter certains problemes potentiels pendant le developpement.
import { StrictMode } from 'react'

// Import de `createRoot` depuis React DOM.
// Cette fonction permet de monter l'application React dans la page HTML.
import { createRoot } from 'react-dom/client'

// Import du fichier CSS global de l'application.
import './index.css'

// Import du composant principal de l'application.
import App from './App.jsx'

// On cible l'element HTML qui possede l'id `root`,
// puis on y affiche l'application React.
createRoot(document.getElementById('root')).render(
  // `StrictMode` encapsule l'application pour aider au developpement
  // en signalant certaines mauvaises pratiques.
  <StrictMode>
    {/* Affichage du composant principal */}
    <App />
  </StrictMode>,
)

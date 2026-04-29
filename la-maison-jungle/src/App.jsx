// Import du hook `useState` depuis React.
// Il permet de gérer un état local dans un composant.
import { useState } from 'react'

// Import du logo React depuis le dossier des assets.
// Cette ressource est disponible si on veut l'afficher dans l'interface.
import reactLogo from './assets/react.svg'

// Import du logo Vite depuis le dossier des assets.
// Comme pour le logo React, il peut servir dans le rendu visuel.
import viteLogo from './assets/vite.svg'

// Import de l'image principale (hero image) utilisée pour la mise en page ou la présentation.
import heroImg from './assets/hero.png'

// Import du fichier CSS principal associé à ce composant.
import './App.css'

// Import du composant `Banner`.
// Ce composant sera affiché à l'intérieur de l'application.
import Banner from './components/Banner'

// Je vais importer le composant Cart

import Cart from './components/Cart'

// J'ai declarer le composant principal de l'application.
function App() {

  // Le composant retourne ici le rendu JSX affiché à l'écran.
  return (
    // Les balises vides `<> </>` sont des fragments React.
    // Elles permettent de regrouper plusieurs éléments sans ajouter de balise HTML inutile.
    <>
      {/* Affichage du composant Banner */}
      <Banner />

      <Cart/>
    </>
  )
}

// Export du composant App pour qu'il puisse être utilisé dans le point d'entrée de l'application.
export default App

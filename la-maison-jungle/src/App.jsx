// Import du hook `useState` depuis React.
// Il permet de gerer un etat local dans un composant.
import { useState } from 'react'

// Import du logo React depuis le dossier des assets.
// Cette ressource est disponible si on veut l'afficher dans l'interface.
import reactLogo from './assets/react.svg'

// Import du logo Vite depuis le dossier des assets.
// Comme pour le logo React, il peut servir dans le rendu visuel.
import viteLogo from './assets/vite.svg'

// Import de l'image principale (hero image) utilisee pour la mise en page ou la presentation.
import heroImg from './assets/hero.png'


// Import du fichier CSS principal associe a ce composant.
import './App.css'

// Import du composant `Banner`.
// Ce composant sera affiche a l'interieur de l'application.
import Banner from './components/Banner'

// Je vais importer le composant Cart
import Cart from './components/Cart'

// Je vais importer le composant QuestionForm
import QuestionForm from './components/QuestionForm'


// Je vais importer le composant Shopping
import ShoppingList from './components/ShoppingList'

// j'ai importer banner.module.css pour pouvoir utiliser les styles de la bannière dans le composant App.
import styles from './styles/banner.module.css'

// Import du composant `Footer` qui affiche la banniere de l'application.
import Footer from './components/Footer'


//J'import le composant Footer.module.css pour pouvoir l'afficher dans le composant App.
import './styles/Footer.module.css'





// J'importe la photo de fleur pour l'utiliser comme logo.
import logo from './assets/fleur.jpg'


// J'ai declarer le composant principal de l'application.
function App() {

  // Le composant retourne ici le rendu JSX affiche a l'ecran.
  return (
    // Les balises vides `<> </>` sont des fragments React.
    // Elles permettent de regrouper plusieurs elements sans ajouter de balise HTML inutile.
    <>
      {/* Affichage du composant Banner */}
     <Banner>
     <img src={logo} alt="Logo de la maison" className={styles['banner-logo']} />
     <h1 className={styles['banner-title']}>Bienvenue a la maison</h1>
      </Banner>

      <Cart/>
  
     <ShoppingList/>
     
      <QuestionForm/>

      <Footer/>

    </>
  )
}

// Export du composant App pour qu'il puisse etre utilise dans le point d'entree de l'application.
export default App

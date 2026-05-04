// Banner affiche la banniere principale de l'application.

// J'importe le style du composant Banner.
import styles from '../styles/banner.module.css'

// Declaration du composant Banner.
const Banner = ({children}) => {
    // Texte affiche dans le titre de la banniere.
    const title = 'Bienvenue a la maison'

    return (
        // Conteneur principal de la banniere.
        <div className={styles.banner}>
            {children}
          
        </div>
    )
}

export default Banner

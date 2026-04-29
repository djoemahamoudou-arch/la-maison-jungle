// Banner affiche la banniere principale de l'application.

// J'importe la photo de fleur pour l'utiliser comme logo.
import fleurLogo from '../assets/fleur.jpg'

// J'importe le style du composant Banner.
import style from '../styles/banner.module.css'

// Declaration du composant Banner.
const Banner = () => {
    // Texte affiche dans le titre de la banniere.
    const title = 'Bienvenue a la maison'

    return (
        // Conteneur principal de la banniere.
        <div className={style.banner}>
            {/* Zone qui regroupe le logo et le titre */}
            <div className={style['banner-banner']}>
                <img
                    src={fleurLogo}
                    alt="Logo fleur La maison jungle"
                    className={style['banner-logo']}
                />
                {/* Titre principal de la banniere */}
                <h1 className={style['banner-title']}>{title}</h1>
            </div>
        </div>
    )
}

export default Banner

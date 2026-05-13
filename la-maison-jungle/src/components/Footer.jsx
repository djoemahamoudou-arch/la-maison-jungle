// Composant `Footer` qui affiche la banniere de l'application.

import styles from '../styles/Footer.module.css' // Import du style associe au composant Footer.
import { useState } from 'react'

const Footer = () => {
    const [inputValue, setInputValue] = useState('');

    const handleinput = (event) => {
        setInputValue(event.target.value)
    }

    const handleBlur = () => {
        if (!inputValue.includes('@gmail.com')) {
            alert('Veuillez entrer une adresse email valide avec @gmail.com.');
        }
    }

    return (
        <footer className={styles.ImjFooter}>
            <div className={styles.ImjFooterElem}>

                <p>© 2026 - La Maison Jungle 🌻</p>

            </div>

            <div className={styles.ImjFooterElem}>
                <p>Contactez-nous: contact@lamaisonjungle.com</p>
            </div>

            <input
                placeholder="Entrez votre email"
                value={inputValue}
                onChange={handleinput}
                onBlur={handleBlur}
            />
        </footer>
    )
}

export default Footer
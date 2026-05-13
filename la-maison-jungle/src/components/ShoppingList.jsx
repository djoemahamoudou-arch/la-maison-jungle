// Ce composant affiche la liste des plantes disponibles.

import styles from '../styles/ShoppingList.module.css'

import PlantItem from './PlantItem'
import monsteraCover from '../assets/aarn-giri-3tYZjGSBwbk-unsplash.jpg'
import ficusCover from '../assets/ficus lyrata.jpg'
import pothosCover from '../assets/pothos argente.jpg'
import yuccaCover from '../assets/yucas.jpg'
import palmierCover from '../assets/palmier.jpg'

// `planListe` est un tableau d'objets.
// Chaque objet represente une plante avec ses informations.
const planListe = [
    // Exemple d'une plante avec ses proprietes.q
    {
        // Nom de la plante.
        name: 'montsera',
        // Type ou famille de plante.
        category: 'exterieur',
        // Identifiant unique utilise par React dans la liste.
        id: '1',
        // Indique si la plante fait partie des meilleures ventes.
        isBestSale: false,
        // Indique si la plante est en offre speciale.
        isSpecialOffer: true ,
        light : 5,
        water: 1,
        cover: monsteraCover
    },

    {
        name: 'ficus lyrata',
        category: 'interieure',
        id: '2',
        isBestSale: true,
        isSpecialOffer: true ,
        light : 1,
        water: 2,
        cover: ficusCover
    },

    {
        name: 'pothos argente',
        category: 'exterieur',
        id: '3',
        isBestSale: false,
        isSpecialOffer: true,
        light : 2,
        water: 3,
        cover: pothosCover
    },

    {
        name: 'yucca',
        category: 'classique',
        id: '4',
        isBestSale: true,
        isSpecialOffer: true,
        light : 4,
        water: 4,
        cover: yuccaCover
    },

    {
        name: 'palmier',
        category: 'classique',
        id: '5',
        isBestSale: false,
        isSpecialOffer: true,
        light:6,
        water : 1,
        cover: palmierCover
    }
]




// J'ai creer un composant SHopping...... 
const ShoppingList = () => {
    return (
        <ul className={styles['img-plant-list']}>
            {
                // On parcourt la liste pour creer un element <li> par plante.
                planListe.map(({ id, name, cover, water, light, isBestSale }) => (
                    <PlantItem
                        key={id}
                        id={id}
                        cover={cover}
                        name={name}
                        water={water}
                        light={light}
                        isBestSale={isBestSale}
                    />
                ))
            }
        </ul>
    )
}


export default ShoppingList

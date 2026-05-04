// Ce composant affiche la liste des plantes disponibles.

import styles from '../styles/ShoppingList.module.css'

import CareScale from './CareScale'

// `planListe` est un tableau d'objets.
// Chaque objet represente une plante avec ses informations.
const planListe = [
    // Exemple d'une plante avec ses proprietes.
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
        water: 1
    },

    {
        name: 'ficus lyrata',
        category: 'interieure',
        id: '2',
        isBestSale: true,
        isSpecialOffer: true ,
        light : 1,
        water: 2
    },

    {
        name: 'pothos argente',
        category: 'exterieur',
        id: '3',
        isBestSale: false,
        isSpecialOffer: true,
        light : 2,
        water: 3
    },

    {
        name: 'yucca',
        category: 'classique',
        id: '4',
        isBestSale: true,
        isSpecialOffer: true,
        light : 4,
        water: 4
    },

    {
        name: 'palmier',
        category: 'classique',
        id: '5',
        isBestSale: false,
        isSpecialOffer: true,
        light:6,
        water : 1
    }
]




// J'ai creer un composant SHopping...... 
const ShoppingList = () => {
    return (
        <ul className={styles['img-plant-list']}>
            {
                // On parcourt la liste pour creer un element <li> par plante.
                planListe.map((plant) => (
                    <li key={plant.id} className={styles['style-imjPlantItem']}>
                        <strong className={styles['plant-name']}>{plant.name}</strong>
                        <span className={styles['plant-category']}>{plant.category}</span>
                        {/* "solde" s'affiche uniquement si la plante est marquee comme best sale. */}
                        {plant.isBestSale && <span className={styles['plant-sale']}>solde</span>}

                        {/* On envoie la valeur `light` pour afficher le niveau de lumiere. */}
                        <CareScale careType="light" scaleValue={plant.light} />

                        {/* On envoie la valeur `eau` pour afficher le niveau d'arrosage. */}
                        <CareScale careType="water" scaleValue={plant.water} />
                        
                    </li>
                ))
            }
        </ul>
    )
}


export default ShoppingList

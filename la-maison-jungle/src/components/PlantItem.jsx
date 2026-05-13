import styles from '../styles/PlantItem.module.css'// Import du style associe au composant PlantItem.
import CareScale from './CareScale'// Import du composant CareScale qui affiche les besoins en eau et en lumière de la plante.

// `PlantItem` est un composant qui affiche les informations d'une plante.
// Il prend en props les details de la plante comme id, cover, name, water, light et isBestSale.

const PlantItem = ({ id, cover, name, water, light, isBestSale }) => {

    const handleClick = (plantName) => {
        console.log(`Je clique sur ${plantName}`);

        event.preventDefault();
    }

    return (
        <li
            key={id} className = {styles.item} onClick = {() => handleClick(name)} // Quand on clique sur l'item, on appelle handleClick avec le nom de la plante.
        >
            <img className={styles.cover} src={cover} alt={`${name} cover`} //  Affiche l'image de la plante avec une description alternative pour l'accessibilite.
            />
            <span className={styles.name}>{name}</span>

            {isBestSale ? <span className={styles.badge}>Meilleure vente</span> : null}

            <div>
                <CareScale careType='water' scaleValue={water} />
                <CareScale careType='light' scaleValue={light} />
            </div>
        </li>
    )
}


export default PlantItem

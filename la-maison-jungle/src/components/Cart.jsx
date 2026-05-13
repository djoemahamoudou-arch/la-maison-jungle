// Le composant Cart affiche le panier de courses.

// Import du fichier CSS pour appliquer le style du panier.
import style from '../styles/Cart.module.css'
// Import du hook `useState` pour memoriser la quantite ajoutee au panier.
import { useState } from 'react'

const Cart = () => {
    // Prix unitaire des plantes ou produits.
    const monteraPrice = 1
    const lerra = 5
    const grout = 7
    const pomme = 5
    const grayi = 85
    // `cart` represente la quantite actuelle de Monstera dans le panier.
    // `updateCart` permet de modifier cette quantite.
    const [cart,updateCart] = useState(0)
    // `openCart` indique si le panier est ouvert ou ferme.
    const[openCart, setOpenCart] = useState(false)

    // Total theorique de tous les produits si on additionne leurs prix.
    const total = monteraPrice + lerra + grout + pomme + grayi

    return openCart ? (
        <div className={style.Cart}>
            <h2 className={style.title}>Votre panier</h2>

        
        <div>
            {/* Affichage du produit et de son prix */}
            Monstera : {monteraPrice} $
            {/* Ajoute 1 article au panier */}
            <button className={style.addButton} onClick={()=>updateCart(cart + 1)}>Ajouter</button>
            {/* Retirer 1 article du panier */}
            <button className={style.removeButton} onClick={()=>updateCart(cart - 1)}>Retirer</button>
        </div>
           

            {/* Affiche le prix total en fonction de la quantite choisie */}
            <p className={style.total}>Total : {monteraPrice* cart} $</p>
            {/*Bouton pour reinitialiser le panier en remettant la quantite a 0 */}
            <button className={style.resetButton} onClick={()=>updateCart(0)}>Réinitialiser le panier</button>
                {/* Bouton pour fermer le panier */}
            <button className={style.closeButton} onClick={()=>setOpenCart(false)}>fermer le panier</button>
        </div>

        
    ): (
       
        <button className={style.openButton} onClick={()=>setOpenCart(true)}>Ouvrir le panier</button>
    )
}

export default Cart

// Le composant Cart affiche le panier de courses.

import style from '../styles/Cart.module.css'

const Cart = () => {
    const montera = 8
    const lerra = 5
    const grout = 7
    const pomme = 5
    const grayi = 85

    const total = montera + lerra + grout + pomme + grayi

    return (
        <div className={style.Cart}>
            <h2 className={style.title}>Votre panier</h2>

            <ul className={style.list}>
                <li>Montera : {montera} $</li>
                <li>Lerra : {lerra} $</li>
                <li>Grout : {grout} $</li>
                <li>Pomme : {pomme} $</li>
                <li>Grayi : {grayi} $</li>
            </ul>

            <p className={style.total}>Total : {total} $</p>
        </div>
    )
}

export default Cart

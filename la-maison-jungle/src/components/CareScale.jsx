const quantityLabel = {
    1: 'peu',
    2: 'modérément',
    3: 'beaucoup',
    4: 'énormément',
    5: 'incroyablement'
}

// Ce composant sert a afficher un niveau de lumiere ou d'arrosage.
const CareScale = ({ scaleValue, careType }) => {
    // Tableau utilise pour repeter l'affichage jusqu'a 5 fois.
    const range = [1, 2, 3, 4, 5]

    // On choisit l'icone a afficher selon le type de besoin.
    const scaleType = careType === 'light' ? '💧' : '☀️'

    return (
        <div
            onClick={() => {
                alert(`Cette plante a besoin de ${quantityLabel[scaleValue]} ${careType === "light" ? "" : "de lumière"}`)
            }}
        >
            {
                // On parcourt `range` pour afficher une icone par niveau.
                range.map((rangeElement) =>
                    rangeElement <= scaleValue ? (
                        <span key={rangeElement.toString()}>{scaleType}</span>
                    ) : null
                )
            }
        </div>
    )
}

export default CareScale

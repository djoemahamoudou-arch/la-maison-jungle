// Importation du hook useState depuis React.
// useState permet de stocker et modifier des données dans le composant.
// useState est une module de React qui facilite la gestion de l'état local dans les composants fonctionnels.
import { useState } from 'react'

// Ici j'ai creer un composant QuestionForm qui affiche un formulaire pour poser une question.
const QuestionForm = () => {

  // `value` contient la valeur actuelle du champ input.
  // `setValue` permet de modifier cette valeur.
  // La valeur initiale est une chaine vide ''.
  const [value, setValue] = useState('');

  // Fonction executee lors de l'envoi du formulaire.
  const handleSubmit = (event) => {

    // Affiche une alerte avec la question saisie.
    alert(value);

    // Empêche le rechargement automatique de la page.
    event.preventDefault();
  };

  const checkValue = (value) => {
    // Si la valeur ne contient pas le mot "Bonjour", on met à jour l'état `value`.
    if (!value.includes('Bonjour')) {
      setValue(value)
    }
  }

  return (

    // Formulaire React.
    // `onSubmit` appelle handleSubmit quand on clique sur "Envoyer".
    <form onSubmit={handleSubmit}>

      {/* Label associe au champ input grace a htmlFor="question". */}
      <label htmlFor="question">Question :</label>

      {/* Champ texte dans lequel l'utilisateur tape sa question. */}
      <textarea
        type="text" // Type du champ : texte.
        id="question" // Identifiant unique du champ.
        name="question" // Nom du champ.
        defaultValue={value} // Valeur affichee dans le champ, liee a l'etat `value`.
        
  
        onChange={(event) => checkValue(event.target.value)}
      />

      {/* Bouton qui envoie le formulaire. */}
      <button type="submit">Envoyer</button>
    </form>
  );
};

// Exportation du composant pour pouvoir l'utiliser ailleurs.
export default QuestionForm;

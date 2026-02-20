import { useState } from "react";

/**
 * Composant Counter : affiche un compteur avec des boutons pour l'incrémenter,
 * le décrémenter par 1 ou 5, et le réinitialiser.
 */
function Counter() {
  // État local pour stocker la valeur actuelle du compteur
  const [count, setCount] = useState(0);

  /**
   * Met à jour le compteur en ajoutant la valeur passée en paramètre.
   * Utilise la fonction de mise à jour avec l'état précédent pour éviter les problèmes de concurrence.
   */
  const updateCount = (value: number) => {
    setCount(prev => prev + value);
  };

  /**
   * Réinitialise le compteur à zéro.
   */
  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Compteur : {count}</h2>
      <button onClick={() => updateCount(-5)}
        disabled={count < 5}
      >
        -5
      </button>
      <button 
        onClick={() => updateCount(-1)}
        disabled={count < 1}
      >
        -1
      </button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => updateCount(1)}>+1</button>
      <button onClick={() => updateCount(5)}>+5</button>
    </div>
  );
}

export default Counter;
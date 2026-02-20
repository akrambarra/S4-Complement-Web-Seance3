import { useState } from "react";

/**
 * Composant ProductFilter : permet de filtrer une liste de produits
 * selon plusieurs critères (recherche, catégorie, prix maximum)
 */
function ProductFilter() {
  /*
  searchTerm : texte saisi dans le champ de recherche
  category : catégorie sélectionnée dans le filtre
  maxPrice : prix maximum sélectionné via le slider
  */
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1000);

  // Liste statique des produits à afficher et filtrer
  const products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 1000 },
    { id: 2, name: 'Phone', category: 'Electronics', price: 500 },
    { id: 3, name: 'Desk', category: 'Furniture', price: 300 },
    { id: 4, name: 'Chair', category: 'Furniture', price: 150 },
    { id: 5, name: 'Lamp', category: 'Furniture', price: 50 }
  ];

  /**
   * filteredProducts : liste des produits filtrés selon :
   * - le nom contient searchTerm (insensible à la casse)
   * - la catégorie correspond (sauf si "all")
   * - le prix est inférieur ou égal à maxPrice
   * Recalculée automatiquement à chaque rendu
   */
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category === 'all' || p.category === category) &&
    p.price <= maxPrice
  );

  /**
   * resetFilters : réinitialise tous les filtres
   * à leur valeur par défaut
   */
  const resetFilters = () => {
    setSearchTerm('');
    setCategory('all');
    setMaxPrice(1000);
  };

  return (
    <div>
      <div>
        <label>Recherche :</label>
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <label>Catégorie :</label>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="all">Toutes</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
        </select>

        <label>Prix max :</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={maxPrice}
          onChange={e => setMaxPrice(Number(e.target.value))}
        />
        <span>{maxPrice}€</span>

        <button onClick={resetFilters}>Réinitialiser</button>
      </div>

      <p>{filteredProducts.length} produit(s) trouvé(s)</p>

      <ul>
        {filteredProducts.map(p => (
          <li key={p.id}>
            {p.name} - {p.category} - {p.price}€
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductFilter;
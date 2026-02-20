import { useState } from "react";

/**
 * Composant TodoList : gestion d'une liste de tâches
 * avec ajout, suppression, complétion et filtrage
 */
function TodoList() {
  /*
  todos : tableau des tâches, chaque tâche a un id, un texte, et un état complété
  input : texte saisi dans le champ d'ajout
  filter : filtre appliqué à l'affichage ('all', 'active', 'completed')
  */
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  // Ajoute une nouvelle tâche à la liste si le champ n'est pas vide
  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  // Bascule l'état complété d'une tâche identifiée par son id
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Supprime une tâche de la liste en fonction de son id
  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  /*
  active : tâches non complétées
  completed : tâches complétées
  all : toutes les tâches
  */
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // Calcul du nombre de tâches complétées pour l'affichage
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div>
      <div>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nouvelle tâche..."
        />
        <button onClick={addTodo}>Ajouter</button>
      </div>

      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
            {todo.text}
            <button onClick={() => removeTodo(todo.id)}>Supprimer</button>
          </li>
        ))}
      </ul>

      <p>{completedCount} / {todos.length} tâches complétées</p>

      <div>
        <button onClick={() => setFilter('all')}>Toutes</button>
        <button onClick={() => setFilter('active')}>Actives</button>
        <button onClick={() => setFilter('completed')}>Terminées</button>
      </div>
    </div>
  );
}

export default TodoList;
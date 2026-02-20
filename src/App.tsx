import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Counter from './Counter'
import TodoList from './TodoList'
import ContactForm from './ContactForm'
import MultiStepForm from './MultiStepForm'
import ProductFilter from './ProductFilter'

function App() {
  return (
    <>
      <h1>Exercice 1</h1>
      <Counter></Counter>
      <h1>Exercice 2</h1>
      <TodoList></TodoList>
      <h1>Exercice 3</h1>
      <ContactForm></ContactForm>
      <h1>Exercice 4</h1>
      <MultiStepForm></MultiStepForm>
      <h1>Exercice 5</h1>
      <ProductFilter></ProductFilter>
    </>
  )
}

export default App

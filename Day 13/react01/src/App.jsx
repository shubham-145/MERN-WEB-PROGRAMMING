import { useState } from 'react'
import Header from './components/Header'
import Person from './components/person'
// import Footer from './components/Footer'
import './App.css'

function App() {
  return <div>
    <Header/>
    <main>
      <h1>Hello, React!!</h1>
      <p>REACT APPLICATION</p>
      <hr/>
      <div>
        <Person/>
      </div>
    </main>
    
  </div>
}

export default App

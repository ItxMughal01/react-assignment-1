import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header'
import Cards from './components/Cards'
import Footer from './components/Footer'
import './App.css'

function App() {

  return (
    <>
    <div className="App">
      <Header />
      <Cards />
      <Footer />
    </div>
    </>
  )
}

export default App

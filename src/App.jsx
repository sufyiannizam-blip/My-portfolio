import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navber from './components/navber/Navber'
import Hero from './components/hero/Hero'
import Project from './components/project/Project'
import AboutMe from './components/aboutMe/AboutMe'
import Footer from './components/footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navber />
      <Hero />
      <Project />
      <AboutMe />
      <Footer />
    </>
  )
}

export default App

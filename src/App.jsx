import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Footer from './components/Footer'
import PathRoute from './Rouet/PathRoute'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Header/>
     <Section1/>
     <Section2/>
     <Section3/>
     <Section4/>
     <Footer/> */}
     <PathRoute/>
    </>
  )
}

export default App

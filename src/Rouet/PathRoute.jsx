import React from 'react'
import Section1 from '../components/Section1'
import Section2 from '../components/Section2'
import Section3 from '../components/Section3'
import Section4 from '../components/Section4'
import Footer from '../components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from '../components/Header'
import Home from '../components/Home'
import Section6 from '../components/Section6'

function PathRoute() {
  return (
   <BrowserRouter>
   <Header/>
   <Routes>
   <Route path='/' element={<Home/>}></Route>
   <Route path='/home' element={<Home/>}></Route>
   <Route path='/Servises' element={<Section2/>}></Route>
   <Route path='/Courses' element={<Section3/>}></Route>
   <Route path='/AboutUs' element={<Section4/>}></Route>
   <Route path='/Feedbacks' element={<Section6/>}></Route>
   </Routes>
   <Footer/>
   </BrowserRouter>
  )
}

export default PathRoute

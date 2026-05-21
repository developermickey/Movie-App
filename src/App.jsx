/* eslint-disable no-unused-vars */
import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import { Contact, Home } from 'lucide-react'
import About from './pages/About'
import Movies from './pages/Movies'
import WatchList from './pages/WatchList'
import ContactUs from './pages/ContactUs'

const App = () => {
  return (
    <>
     <Navbar />
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/watchlist" element={<WatchList />} />
     </Routes>
    
    </>
  )
}

export default App
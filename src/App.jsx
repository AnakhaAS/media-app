import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './Pages/Landingpage'
import Watchhistory from './Pages/Watchhistory'
import Home from './Pages/Home'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Landingpage/>}/>
         <Route path='/home' element={<Home/>}/>
          <Route path='/watchhistory' element={<Watchhistory/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App

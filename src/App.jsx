import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link, Outlet, useParams } from 'react-router';
import Home from './pages/Home/Home'
import Animals from './pages/Animals/Animals';
import Contact from './pages/Contact/Contact';

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/animals' element={<Animals />} />
      <Route path='/contact' element={<Contact />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App

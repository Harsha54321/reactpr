import React from 'react'
import './App.css'
import { BrowserRouter as Router, Route, NavLink, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import BlogList from './component/BlogList'
import AipUseeffect from './component/AipUseeffect'

export default function App() {
  return (
    <div>
      <Router>
        <div>
          <nav>
            <NavLink to="/">
              Home
            </NavLink>
            <NavLink to="/about">
              About
            </NavLink>
            <NavLink to="/contact">
              Contact
            </NavLink>
            <NavLink to="/dashboard">
              Dashboard
            </NavLink>
            <NavLink to="/blogs">BlogList</NavLink>
          </nav>

          <div className="main-content">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/dashboard' element={<Dashboard />} />
              <Route path="/blogs" element={<AipUseeffect />} />
              <Route path="/blogs/:id" element={<BlogList />} />
            </Routes>
          </div>
        </div>
      </Router>




    </div>
  )
}


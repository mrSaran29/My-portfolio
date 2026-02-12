import React from 'react'
import {BrowserRouter as Router,Routes,Route}from 'react-router-dom'

import About from './About'
import Skill from './Skill'

import Contact from './Contact'
import Project from './Project'
import Certificate from './Certificate'


const App = () => {
  
  return (
    <div className='main'>
    <Router>
      <Routes>
        
        <Route path='/' element={<About/>}  />
        <Route path='/Skill' element={<Skill/>}  />
        <Route path='/Project' element={<Project/>}  />
        <Route path='/Contact' element={<Contact/>}  />
        <Route path='/Certificate' element={<Certificate/>}/>
      </Routes>
    </Router>
    </div>
    
  )
}

export default App
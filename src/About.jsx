import React, { useRef } from 'react'

import './About.css'
import { Link } from 'react-router-dom'
import { TbMailFilled } from "react-icons/tb";
import { BsGithub } from "react-icons/bs"
import { FaLinkedin } from "react-icons/fa";
import Skill from './Skill';
import Project from './Project';
import Certificate from './Certificate';
import Contact from './Contact';
import profile from './assets/WhatsApp Image 2026-01-23 at 6.30.32 PM.jpeg'
import { IoMdArrowDroprightCircle } from "react-icons/io"
import resume from './assets/SARAN M-Resume.pdf'
import M from './assets/letter-m.png'


const About = () => {
  const skillRef = useRef(null)
  const projectRef = useRef(null)
  const certificateRef = useRef(null)
  const contactRef = useRef(null)
 

  return (

    <div style={{backgroundColor:'black'}}>
    

      <div className='dash'>
       
        <div className='name '>
          <img className='M' src={M} alt="" /><h4 className='M1'>SARAN</h4>
       
          <h2 style={{ fontSize: '30px',color:'white',position:'absolute',top:'160px',left:'150px' }}>HI,I'M SARAN</h2>
          <h4 className='full' >Web Developer</h4>
           <h4 
        style={{ width: '500px', fontSize: '20px', color: 'white',position:'absolute',top:'250px' }}>
        Entry level MERN Stack Developer with strong problem solving skills and a passion for clean efficient code
      </h4>
          <div style={{position:'absolute',top:'380px',left:'180px'}}>
   <a href="mailto:saran2962002@gmail.com?subject=Portfolio%20Contact&body=Hello%20Saran," >
  <TbMailFilled style={{ width: '35px', height: '35px', color: 'white', margin: '15px' }} />
</a>

          
          
         <a 
  href="https://github.com/mrSaran29" 
  target="_blank" 
  style={{textDecoration: 'none'}}
>
  <BsGithub style={{width:'35px', height:'35px', color:'white', margin:'15px', cursor:'pointer'}} />
</a>

          <a 
  href="https://www.linkedin.com/in/saran-m-47b295395/" 
  target="_blank" 
  style={{textDecoration:'none'}}
>
  <FaLinkedin style={{width:'35px',height:'35px',color:'white',margin:'15px',cursor:'pointer'}} />
</a>

          </div>
<a
  href={resume}
  target="_blank"
  rel="noopener noreferrer"
  className="res-but"
>
  My Resume
  <IoMdArrowDroprightCircle className="res-icon" />
</a>
        </div>

        <div className='photo'>
           <div>
            <ul className='uldiv'>
              <li><Link className='list' to='/'>About</Link></li>
              <li><Link className='list' onClick={() => skillRef.current.scrollIntoView({ behavior: "smooth" })}>Skill</Link></li>
              <li><Link className='list' onClick={() => projectRef.current.scrollIntoView({ behavior: "smooth" })}>Project</Link></li>
              <li><Link className='list' onClick={() => certificateRef.current.scrollIntoView({ behavior: "smooth" })}>Certificate</Link></li>
              <li><Link className='list' onClick={() => contactRef.current.scrollIntoView({ behavior: "smooth" })}>Contact</Link></li>
            </ul>
          </div>
      
        </div>

      </div>
         <div className='circle'>
<div class="profile-ring">
  <img  src={profile} alt="profile" />
</div>

         </div>

         
         <div>
          <Skill val={skillRef}/>
         </div>
         <div>
          <Project val={projectRef}/>
         </div>
         <div>
          <Certificate val={certificateRef}/>
         </div>
         <div>
          <Contact val={contactRef}/>
         </div>

   
         
         
  
    </div>
    
  )
}

export default About
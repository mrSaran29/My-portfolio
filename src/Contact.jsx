import React from 'react'
import './Contact.css'
import { TbMailFilled } from "react-icons/tb";
import { BsGithub } from "react-icons/bs"
import { FaLinkedin } from "react-icons/fa";

const Contact = ({val}) => {
  return (
    <div style={{width:'100%',height:'510px',backgroundColor:'black',color:'white'}} ref={val}>
    <h1>Contact Us</h1>
    <div style={{width:'100%',height:'400px',display:'flex'}}>
      <div style={{width:'50%',height:'400px',textAlign:'center'}}>
        <h4>Let’s build something great together! Contact me for collaborations, opportunities, or freelance work</h4>
        <h2>Follow on</h2>
          <div>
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

      </div>
      <div style={{width:'50%',height:'400px',textAlign:'center'}}>
        <form  action="https://formspree.io/f/mwpapbdr" method='POST' >
        <input className='inp-box' type="text" name='name' placeholder='Name' /><br /><br /><br />
        <input className='inp-box' type="text" name='mail' placeholder='Email' /><br /><br /><br />
        <textarea className='text-box' name="message" id="" placeholder='Message'></textarea><br /><br /><br />
        <input type="submit" className='but' />
        
        </form>

      </div>

    </div>
    <div style={{width:'100%',height:'70px',backgroundColor:'blueviolet',textAlign:'center'}}>
      <h4>  © 2025 Saran MERN Stack Developer Portfolio. All rights reserved.</h4>
       
                  <a href="mailto:saran2962002@gmail.com?subject=Portfolio%20Contact&body=Hello%20Saran," >
                    <TbMailFilled style={{ width: '30px', height: '30px', color: 'white',cursor:'pointer',position:'relative',bottom:'15px'}} />
                  </a>
                  
                 <a 
          href="https://github.com/mrSaran29" 
          target="_blank" 
          style={{textDecoration: 'none'}}
        >
          <BsGithub style={{width:'30px', height:'30px', color:'white', cursor:'pointer',position:'relative',bottom:'15px',left:"5px"}} />
        </a>
        
                  <a 
          href="https://www.linkedin.com/in/saran-m-47b295395/" 
          target="_blank" 
          style={{textDecoration:'none'}}
        >
          <FaLinkedin style={{width:'30px',height:'30px',color:'white',cursor:'pointer',position:'relative',bottom:'15px',left:"10px"}} />
        </a>
        
                 

    </div>
    </div>
  )
}

export default Contact
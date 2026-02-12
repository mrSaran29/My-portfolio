import React from 'react'
import { IoMdArrowDroprightCircle } from "react-icons/io"

const Certificate = ({val}) => {
  return (
    <div style={{ width: '100%', height: '430px', backgroundColor: 'black', color: 'white'}} ref={val}>
      <h1>Certificate</h1>
      <div style={{display:'flex'}}>
      <div style={{width:'350px',height:'200px',borderRadius:"20px",backgroundColor:'transparent',margin:'50px',color:'white',textAlign:'center',borderTop:'2px solid blueviolet',borderBottom:'2px solid blueviolet',borderRight:"2px solid blueviolet",borderLeft:'2px solid blueviolet'}}>
       <h3 style={{fontSize:'15px'}}>Diploma in mechanical engineering</h3>
       <h3>2017 - 2020</h3>
       <h3 style={{fontSize:'18px'}}>Konghu velalar polytechnic college</h3>
       <IoMdArrowDroprightCircle style={{width:'30px',height:'30px',color:'blueviolet'}} />
      </div>
      <div style={{width:'350px',height:'200px',borderRadius:"20px",backgroundColor:'transparent',margin:'50px',color:'white',textAlign:'center',borderTop:'2px solid blueviolet',borderBottom:'2px solid blueviolet',borderRight:"2px solid blueviolet",borderLeft:'2px solid blueviolet'}}>
       <h3>MERN Stack Course</h3>
       <h3>APR 2025 - JUL 2025</h3>
       <h3>Fortune Innovatives Tiruppur</h3>
       <IoMdArrowDroprightCircle style={{width:'30px',height:'30px',color:'blueviolet'}} />
      </div>
      <div style={{width:'350px',height:'200px',borderRadius:"20px",backgroundColor:'transparent',margin:'50px',color:'white',textAlign:'center',borderTop:'2px solid blueviolet',borderBottom:'2px solid blueviolet',borderRight:"2px solid blueviolet",borderLeft:'2px solid blueviolet'}}>
       <h3>Fullstack developer Intern</h3>
       <h3>AUG 2025 - OCT 2025</h3>
       <h3>Fortune Innovatives Tiruppur</h3>
       <IoMdArrowDroprightCircle style={{width:'30px',height:'30px',color:'blueviolet'}} />
      </div>
      </div>

      </div>
  )
}

export default Certificate
import React from 'react'
import './Skill.css'

const Skill = ({val}) => {
  return (
    <div className="skill-section" ref={val}>
      <div style={{height:'50px'}}>
        <h2>SKILL</h2>
      </div>
      
      <div className="skill-group">
        <h3>Frontend</h3>
        <div className="skill-icons">
          <div className="cont"><img src="https://img.icons8.com/color/48/javascript--v1.png" alt="javascript"/>javascript</div>
          <div className="cont"><img src="https://img.icons8.com/office/40/react.png" alt="react"/>react</div>
          <div className="cont"><img src="https://img.icons8.com/color/48/html-5--v1.png" alt="html"/>html5</div>
          <div className="cont"><img src="https://img.icons8.com/color/48/css3.png" alt="css"/>css</div>
          <div className="cont"><img src="https://img.icons8.com/fluency/48/tailwind_css.png" alt="tailwind"/>tailwind</div>
          <div className="cont"><img src="https://img.icons8.com/color-glass/48/bootstrap.png" alt="bootstrap"/>bootstrap</div>
        </div>
      </div>

      <div className="skill-group">
        <h3>Back End</h3>
        <div className="skill-icons">
          <div className="cont"><img src="https://img.icons8.com/fluency/48/node-js.png" alt="node-js"/>node js</div>
          <div className="cont"><img src="https://img.icons8.com/nolan/64/express-js.png" alt="express-js"/>express</div>
          <div className="cont"><img src="https://img.icons8.com/color/48/mongo-db.png" alt="mongo-db"/>mongodb</div>
          <div className="cont"><img src="https://img.icons8.com/external-those-icons-flat-those-icons/48/external-MySQL-programming-and-development-those-icons-flat-those-icons.png" alt="mysql"/>mysql</div>
        </div>
      </div>

      <div className="skill-group">
        <h3>Tools & Platforms</h3>
        <div className="skill-icons">
          <div className="cont"><img src="https://img.icons8.com/color/48/git.png" alt="git"/>git</div>
          <div className="cont"><img src="https://img.icons8.com/3d-fluency/94/github.png" alt="github"/>github</div>
          <div className="cont"><img src="https://img.icons8.com/color/48/lightning-bolt.png" alt="bolt"/>thunderclient</div>
          <div className="cont"><img src="https://img.icons8.com/office/40/triangle-stroked.png" alt="triangle"/>vercel</div>
        </div>
      </div>

    </div>
  )
}

export default Skill

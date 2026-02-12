import React, { useRef } from "react";
import img from "../src/assets/6860952.jpg";
import img2 from "../src/assets/2512687.jpg";
import img3 from "../src/assets/2778280.jpg";
import { HiLink } from "react-icons/hi";
import { BsGithub } from "react-icons/bs";
import "./About.css";
import img4 from '../src/assets/3914042.jpg'

const Project = ({ val }) => {
  const sliderRef = useRef();

  const slideLeft = () => {
    sliderRef.current.scrollBy({ left: -380, behavior: "smooth" });
  };

  const slideRight = () => {
    sliderRef.current.scrollBy({ left: 380, behavior: "smooth" });
  };

  return (
    <div
      style={{
        width: "100%",
        height: "580px",
        backgroundColor: "black",
        color: "white",
      }}
      ref={val}
    >
      <h1 style={{ margin: "15px", fontSize: "40px" }}>PROJECTS</h1>
      <h4 style={{ margin: "15px", fontSize: "20px" }}>
        Following projects showcases my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos in it. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively
      </h4>

      {/* SLIDER SECTION */}
      <div style={{ position: "relative", width: "100%" }}>
        {/* LEFT ARROW */}
        <button
          onClick={slideLeft}
          style={{
            position: "absolute",
            left: "10px",
            top: "45%",
            fontSize: "40px",
            background: "transparent",
            color: "blueviolet",
            border: "none",
            cursor: "pointer",
            zIndex: 20,
          }}
        >
          ❮
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={slideRight}
          style={{
            position: "absolute",
            right: "10px",
            top: "45%",
            fontSize: "40px",
            background: "transparent",
            color: "blueviolet",
            border: "none",
            cursor: "pointer",
            zIndex: 20,
          }}
        >
          ❯
        </button>

        {/* SLIDER WRAPPER */}
        <div
          ref={sliderRef}
          style={{
            display: "flex",
            overflowX: "auto",
            scrollBehavior: "smooth",
            padding: "20px",
            gap: "20px",
            scrollbarWidth: "none",
          }}
        >
          {/* CARD 1 */}
          <div style={cardStyle}>
            <img style={imgStyle} src={img} alt="" />
            <h3 style={titleStyle}>E-Commerce Website</h3>
            <p style={pStyle}>
             Created a user-friendly shopping app with cart, checkout, and Stripe-based payments.
Integrated admin controls and order tracking through dedicated APIs  and deployed the frontend on Github using Vercel

            </p>
            <div style={iconRow}>
              <a href="https://ecommerce-web-gold-phi.vercel.app/" target="_blank" style={iconCircle}>
                <HiLink style={iconStyle} />
              </a>
              <a href="https://github.com/mrSaran29/Ecommerce_web" target="_blank" style={iconCircle}>
                <BsGithub style={iconStyle} />
              </a>
            </div>
          </div>

          {/* CARD 2 */}
          <div style={cardStyle}>
            <img style={imgStyle} src={img2} alt="" />
            <h3 style={titleStyle}>Construction Website</h3>
            <p style={pStyle}>
      Built a property and construction materials platform with Express.js, MongoDB, and Cloudinary image uploads.
Implemented authentication and deployed the backend on Render using MongoDB Atlas.

            </p>
            <div style={iconRow}>
              <a href="#" target="_blank" style={iconCircle}>
                <HiLink style={iconStyle} />
              </a>
              <a href="#" target="_blank" style={iconCircle}>
                <BsGithub style={iconStyle} />
              </a>
            </div>
          </div>

          {/* CARD 3 */}
          <div style={cardStyle}>
            <img style={imgStyle} src={img3} alt="" />
            <h3 style={titleStyle}>Task Manager</h3>
            <p style={pStyle}>
              Developed a task management platform enabling users to add, edit, delete, and prioritize tasks.
Integrated secure login and efficient API-based data storage for smooth task workflow.
            </p>
            <div style={iconRow}>
              <a href="https://taskmanager-frontend-teal.vercel.app/" target="_blank" style={iconCircle}>
                <HiLink style={iconStyle} />
              </a>
              <a href="https://github.com/mrSaran29/Taskmanager-frontend" target="_blank" style={iconCircle}>
                <BsGithub style={iconStyle} />
              </a>
            </div>
          </div>

          {/* CARD 4 */}
          <div style={cardStyle}>
            <img style={imgStyle} src={img4} alt="" />
            <h3 style={titleStyle}>Notes API</h3>
            <p style={pStyle}>
              Created a Title and Notes app with CRUD features and smooth data management.
Designed an intuitive interface backed by a reliable API.Integrated a clean UI and backend APIs to store
            </p>
            <div style={iconRow}>
              <a href="https://notes-api-frontend-delta.vercel.app/" target="_blank" style={iconCircle}>
                <HiLink style={iconStyle} />
              </a>
              <a href="https://github.com/mrSaran29/Notes-Api-Frontend" target="_blank" style={iconCircle}>
                <BsGithub style={iconStyle} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;

// Reusable Styles
const cardStyle = {
  minWidth: "350px",
  height: "400px",
  backgroundColor: "#14053B",
  borderRadius: "10px",
  textAlign: "center",
  padding: "10px",
  
};

const imgStyle = {
  width: "300px",
  height: "200px",
  margin: "20px",
  borderRadius: "20px",
};

const iconCircle = {
  width: "40px",
  height: "40px",
  borderRadius: "100%",
  backgroundColor: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  margin: "0 10px",
  textDecoration: "none",
  
};

const iconStyle = {
  width: "28px",
  height: "28px",
  color: "black",
};

const pStyle = {
  fontSize: "11px",

};

const iconRow = {
  display: "flex",
  justifyContent: "center",
  marginTop: "10px",
};
const titleStyle={

  
}

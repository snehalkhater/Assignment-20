import React from 'react'
import './About.css'
import Navbar from "./Navbar.jsx";

function About() {
  return (
    <div className="about-container">
      <Navbar />
      <h1>About</h1>
      <p>Some information about this app or you.</p>
    </div>
  )
}

export default About;

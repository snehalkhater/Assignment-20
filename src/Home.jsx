import React from 'react'
import './Home.css'
import Navbar from "./Navbar.jsx";

function Home() {
  return (
    <div className="Home-container">
      <Navbar />
      <h1>Welcome to the Home Page</h1>
      <p>This is the homepage of your simple React router project.</p>
    </div>
  )
}

export default Home;

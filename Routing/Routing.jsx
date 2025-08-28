import React from 'react'
import Navbar from '../src/component/Navbar'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from '../src/component/Home';


function Routing() {
  return (
    <Router>
      
       <Navbar/>
  <div className="pt-[80px]">
        <Routes>
          <Route path="/" element={<Home />} />
       
        </Routes>
     </div>
    </Router>
  )
}

export default Routing

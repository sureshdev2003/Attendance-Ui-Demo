import React from "react";


const Navbar = () => {
    
    return (
        <div className="Navbar">
            <span className="nav-logo">Attendance</span>
            <div className="nav-items">
                <a href="/Home ">Home</a>
                <a href="/about">About</a>
                <a href="/service">Service</a>
                <a href="/contact">Contact</a>
            </div>
            <div className="nav-tag" >
                <div ClassName="bar"></div>
            </div>
        </div>
    );
};

export default Navbar;
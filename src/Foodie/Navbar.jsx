import React from "react";
import ReactDOM from "react-dom/client";
import './Navbar.css'
function Navbar(){
    return(
        <>
        <nav>
            <h2>FullStack Foodie <span>Hub</span></h2><br/>
            <ul>
                <li>Home</li>
                <li>Menu</li>
                <li>Offers</li>
                <li>About</li>
            </ul>
            <button>Login</button>
        </nav>
        
        </>
    )

}
export default Navbar
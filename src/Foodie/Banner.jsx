import React from "react";
import ReactDOM from "react-dom/client";
import './Banner.css'
function Banner(){
    return(
        <>
        <div class ="main">
            <div class="headings">
                <p>GOOD FOOD GOOD MOON</p>
                <h1>Delicious food delivered to  your door!</h1>
                <p>Discover your fovourite meals from thr best restaurant around you.</p>
               <div class="search-box">
                    <span class="search-icon">⌕</span>
                    <input type="text" placeholder="Search your favourite food..."/>
                    <button>Search</button>
                </div>
            </div>
            <img src="https://img.magnific.com/premium-photo/taking-slice-hot-freshly-baked-pizza-with-melting-cheese-prosciutto_53419-21225.jpg?semt=ais_hybrid&w=740&q=80"alt="pizza"/>
        </div>
        </>
    )
}
export default Banner
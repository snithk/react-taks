import React from "react";
import ReactDOM from "react-dom/client";
import './Offers.css'
function Offers(){
    return(
        <div class="offer-banner">

            <div class="offer-content">
                <p class="offer-label">LIMITED TIME OFFER</p>

                <h2>Good food deserves<br/>a great deal!</h2>

                <p>Enjoy 20% OFF on your first order.</p>

                <button class="offer-button">Use code: FIRST20</button>
            </div>

            <div class="discount-circle">
                <h2>20%</h2>
                <p>OFF</p>
            </div>

        </div>
    )
}
export default Offers
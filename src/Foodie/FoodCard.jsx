import React from "react";
import ReactDOM from "react-dom/client";
import './FoodCard.css'
function FoodCard(){
    return(
    <div class="popular-section">

        <div class="popular-header">
            <div>
                <p class="subtitle">CUSTOMER FAVOURITES</p>
                <h2>Popular dishes</h2>
            </div>

            <p class="description">Fresh picks, loved by everyone.</p>
        </div>

        <div class="popular-container">

            <div class="dish-card">
                <img src="https://i.pinimg.com/originals/e4/38/d7/e438d71f8b432d9b536eb064bdb1a6ef.jpg" alt="Margherita Pizza"/>

                <div class="dish-details">
                    <div class="dish-title">
                        <h3>Margherita Pizza</h3>
                        <span>₹249</span>
                    </div>

                    <p>Classic cheese & tomato</p>

                    <div class="dish-info">
                        <span>⭐ 4.5</span>
                        <span>25–30 min</span>
                    </div>
                </div>
            </div>

            <div class="dish-card">
                <img src="https://t3.ftcdn.net/jpg/21/64/77/90/360_F_2164779067_dhhnJ43RMgtn86vebd43bufp7BX0dYHo.jpg" alt="Cheese Burger"/>

                <div class="dish-details">
                    <div class="dish-title">
                        <h3>Cheese Burger</h3>
                        <span>₹149</span>
                    </div>

                    <p>Juicy and full of flavour</p>

                    <div class="dish-info">
                        <span>⭐ 4.3</span>
                        <span>20–25 min</span>
                    </div>
                </div>
            </div>

            <div class="dish-card">
                <img src="https://t4.ftcdn.net/jpg/15/52/34/61/360_F_1552346160_xKSpIrdNUQr67ZyL5KQkZH0rzXSKBXlE.jpg" alt="Chicken Biryani"/>

                <div class="dish-details">
                    <div class="dish-title">
                        <h3>Chicken Biryani</h3>
                        <span>₹299</span>
                    </div>

                    <p>Aromatic dum biryani</p>

                    <div class="dish-info">
                        <span>⭐ 4.8</span>
                        <span>30–35 min</span>
                    </div>
                </div>
            </div>

            <div class="dish-card">
                <img src="https://t3.ftcdn.net/jpg/07/53/32/50/360_F_753325013_PF184qTT3h9jQxFKHpYYSs3RmeWxyJAK.jpg" alt="Chocolate Brownie"/>

                <div class="dish-details">
                    <div class="dish-title">
                        <h3>Chocolate Brownie</h3>
                        <span>₹99</span>
                    </div>

                    <p>Rich and fudgy delight</p>

                    <div class="dish-info">
                        <span>⭐ 4.6</span>
                        <span>15–20 min</span>
                    </div>
                </div>
            </div>

        </div>

    </div>
    )
}
export default FoodCard
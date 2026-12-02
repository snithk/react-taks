import React from "react";
import ReactDOM from "react-dom/client";
import './Categories.css'
function Categories(){
    return(
        <div class="category-section">

            <div class="category-header">
                <div>
                    <p class="subtitle">EXPLORE</p>
                    <h2>Browse by category</h2>
                </div>

                <p class="description">
                    Something delicious for every craving.
                </p>
            </div>

            <div class="category-container">

                <div class="category-card">
                    <div class="category-icon">🍕</div>
                    <h3>Pizza</h3>
                </div>

                <div class="category-card">
                    <div class="category-icon">🍔</div>
                    <h3>Burgers</h3>
                </div>

                <div class="category-card">
                    <div class="category-icon">🍛</div>
                    <h3>Biryani</h3>
                </div>

                <div class="category-card">
                    <div class="category-icon">🍰</div>
                    <h3>Desserts</h3>
                </div>

            </div>

        </div>
    )
}
export default Categories
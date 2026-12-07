import React from 'react'
import "./Card.css"
export default function Card(props) {
  return (
    <div class="flex">
        <div class="card">
            <p>{props.count}</p>
            <img src={props.img} alt={props.a}/>
          
        </div>
        
      </div>
  )
}

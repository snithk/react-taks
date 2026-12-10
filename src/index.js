// let ele=document.createElement("h1")
// ele.textContent="hello this is snitthik using dom manipluation"
// ele.id="id1"
// document.getElementById("root").appendChild(ele)

//2nd way
// let React=require("react")
// let reactdom=require("react-dom")
// reactdom.render(<h1>welcom the react using the second way</h1>,document.getElementById("root"),()=>{
//   console.log("i am in console.log")
// })
// let reactdom=require("react-dom")
// reactdom.render(<h1>welcom the react using the second way</h1>,document.getElementById("root"),()=>{
//   console.log("i am in console.log")
// })
//with es6
// import React from "react";
// import ReactDOm from "react-dom"
// let Reactdom=require("react-dom")
// Reactdom.render(<h1>welcom the react using the third way</h1>,document.getElementById("root"),()=>{
//   console.log("i am in console.log")
// })

// import React from "react";
// import ReactDOM from "react-dom/client"
// let myrootelement=ReactDOM.createRoot(document.getElementById("root"))
// myrootelement.render(<h1>welcome to react using create root</h1>)
 
// import React  from "react";
// import ReactDOM from "react-dom/client"
// ReactDOM.createRoot(document.getElementById("root")).render((<h1>welcome to react using create root</h1>))

//adding the multiple elemnents in the array

// ReactDOM.createRoot(document.getElementById("root")).render([<h1>using the multiple ways</h1>,<h3>lorem12sdfgh</h3>,<p>wel come to the page</p>])
//adding multiple elements using the html tags
// ReactDOM.createRoot(document.getElementById("root")).render(
// <div>
// <h1>using the multiple ways</h1>
// <h3>lorem12sdfgh</h3>
// <p>wel come to the page</p>
// </div>
// )
//adding the multiple elementas using the fragemnts tags
// let a="snithik"
// ReactDOM.createRoot(document.getElementById("root")).render(
// <react-fragment>
// <h1>using the multiple ways ,{a}</h1>
// <h3>lorem12sdfgh</h3>
// <p>wel come to the page</p>
// </react-fragment>
// )
// import React  from "react";
// import ReactDOM from "react-dom/client"
// let name="Hero"
// let name1="heroine"
// let c=100
// let o=600
// let k=300

// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>

//     <h1 contentEditable="false" > {name}: Hello, {name1}!</h1>
//     <p>{name} ,{name1}: How much did you spend yesterday?</p>
// <p> {name}. I spent {c} Rs on coffee, {k} Rs on KFC, and {o} Rs on other expenses.</p>
// <p>{name1}: Okay! Your total expenses are ,{c+k+o},Rs.</p>
// <p> Hero: Yes, that's correct. I'll try to spend less next time.</p>
//     </>
// )

//enternal css
// import React  from "react";
// import ReactDOM from "react-dom/client"
// import './index.css'
// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>
//     <h1>welcome to the page</h1>
//     <div class="divimg">
//         <img src="https://www.google.com/imgres?imgurl=https://img.magnific.com/free-photo/smiling-young-woman-holding-retro-camera_329181-142.jpg?semt%3Dais_hybrid%26w%3D740%26q%3D80&imgrefurl=https://www.magnific.com/free-photos-vectors/hd-photograph&h=0&w=0&tbnid=CPTiNeLOdRt8FM&source=sa.im&tbnh=452&tbnw=679&usg=AI4_-kRydAzMH35CnRI63T6OfXEnZOZXlQ&vet=1&docid=rf2dINfB9fAT7M" alt=""/>
//     </div>
//     <p> welcome to the page</p>
//     </>
// )
//internal css

// import React  from "react";
// import ReactDOM from "react-dom/client"
// import image from "./images/image.jpg";
// let styleh1={
//     color: "blue",
//     textAlign: "center",
//     padding:"10px",
//     margin: "10px",
// }
// let imgage1={
//     width:"300px",
//     height:"400px",
    
// }
// let divimg={
//     display: "flex",
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center"
// }
// let p={
//     textAlign: "center",
//     fontSize: "20px"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>
//     <h1 style={styleh1}>welcome to the page</h1>
//     <div style={divimg}>
//         <img style={imgage1} src={image} alt=""/>
//     </div>
//     <p style={p}> welcome to the page</p>
//     </>
// )ReactDOM.createRoot(document.getElementById("root")).render(
// import React  from "react"
// import ReactDOM from "react-dom/client"
// import './index.css'


// let emoji=""
// let wish=""
// let mesage2=""
// let bgcolor=""


// const date=new Date(2026,10,28,5,30,25)
// const time = date.getHours();
// const spdate=(date.toLocaleDateString()); 
// const sptime=(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

// if (time>=4 && time<12){
   
  
//     emoji="🌄"
//     wish="Good Morning"
//     mesage2="A beautiful day iswaiting for you . Make it count!"
//     bgcolor="linear-gradient(135deg, #FAD0C4, #FFD1FF)"

// }
// else if(time>12 && time<=17){
//     emoji="☀️"
//     wish="Good Afternoon!"
//     mesage2="Hope your day is going smoothly so far."
//     bgcolor="linear-gradient(135deg, #F6D365, #FDA085)"



// }
// else{
//     emoji="🌠 "
//     wish="Good Night! "
//     mesage2= "Time to wind down and relax after a long day"
//     bgcolor="linear-gradient(135deg, #141E30, #243B55)"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>
//     <div className="div1">
//         <p>MY DAY</p>
//         <p>YOUR DAILY COMPANION</p>
//     </div>
//   <div className="middle" style={{ background: bgcolor }}>
//     <div className="div2">

//         <p>A MESSAGE JUST FOR YOU</p>

//         <p className="imag21">{emoji}</p>

//         <h1>{wish}</h1>

//         <p>{mesage2}</p>

//         <hr/>

//         <div>
//             <div>
//                 <p>Date</p>
//                 <p>{spdate}</p>
//             </div>

//             <div>
//                 <p>Time</p>
//                 <p>{sptime}</p>
//             </div>
//         </div>

//         <button>MAKE TODAY AMAZING</button>

//     </div>
//     </div>

//     </>
// )
import React from "react";
import ReactDom from 'react-dom/client'
import App from './App'

ReactDom.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <App/>
    </React.StrictMode>
    
)
// import React from "react";
// import ReactDom from 'react-dom/client'
// class App extends React.Component{
//     render(){
//         return(
//             <>
//             <h1>welcome to the page</h1>
//             </>
//         )
//     }
// }
// export default App

// import React from "react";
// import ReactDom from "react-dom/client";
// import ComOne from "./ComOne";
// import ComTwo from "./ComTwo"
// function App(){
//     return(
//         <>
//         <ComOne/>
//         <ComTwo/>
//            <ComOne/>
//               <ComOne/>
//         </>
//     )
// }
// export default App


// import React from "react";
// import ReactDom from "react-dom/client";
// import myName ,{ lastname,add ,mul1,export1} from "./Export";
// let ans=add()
// let mul=mul1(20,21)
// function App(){
//     return(
//         <>
     
//    <h1>my name is {myName} </h1>
//         <h1>my last name is {lastname} </h1>
//         <h1>{ans}</h1>
//         <h1>{mul}</h1>
//         <h1>export1</h1>
//     </>
//     )
// }
// export default App


//fooie compaents page
import React from "react";
import ReactDom from "react-dom/client";
import Navbar from "./Foodie/Navbar";
import Banner from "./Foodie/Banner";
import Categories from "./Foodie/Categories";
import FoodCard from "./Foodie/FoodCard";
import Offers from "./Foodie/Offers";
import Footer from "./Foodie/Footer";
// import Card from "./MoiveCard/Card";
import Card from './Statecard/Card'

import InstartCard from "./Instrampostcrad/InstartCard";
function App(){
    return(
        // <>
     
        // <Navbar/>
        // <Banner/>
        // <Categories/>
        // <FoodCard/>
        // <Offers/>
        // <Footer/>
        // </>
        <div style={{
   
  display :"flex" ,
   gap: "35px",
   flexWrap: "wrap",
   justifyContent:"center",
  
  padding: "10px",
  paddingTop: "0%",
 
     }}>
        {/* <Card img="./Assets/images1.jpeg" a="scene" count="1"/>
        <Card img="./Assets/images2.jpeg" a="scene" count="2"/>
        <Card img="./Assets/images3.jpeg" a="scene" count="3"/>
        <Card img="./Assets/images10.jpeg" a="scene" count="4"/>
        <Card img="./Assets/images4.jpeg" a="scene" count="5"/>
        <Card img="./Assets/images5.jpeg" a="scene" count="6"/>
        <Card img="./Assets/images6.jpeg" a="scene" count="7"/>
        <Card img="./Assets/images7.jpeg" a="scene" count="8"/>
        <Card img="./Assets/images8.jpeg" a="scene" count="9"/>
        <Card img="./Assets/images9.jpeg" a="scene" count="10"/> */}
        {/* <Card/> */}
        <InstartCard/>
        </div>
    )
}
export default App








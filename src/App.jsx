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

import React from "react";
import ReactDom from "react-dom/client";
import Navbar from "./Foodie/Navbar";
import Banner from "./Foodie/Banner";
import Categories from "./Foodie/Categories";
import FoodCard from "./Foodie/FoodCard";
import Offers from "./Foodie/Offers";
import Footer from "./Foodie/Footer";
function App(){
    return(
        <>
     
        <Navbar/>
        <Banner/>
        <Categories/>
        <FoodCard/>
        <Offers/>
        <Footer/>
        </>
    )
}
export default App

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








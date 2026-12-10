

import React, { Component } from 'react'
import "./Card.css"
import demoVideo from "./screenrecording-2026-12-07_19-59-40.mp4"
export default class Card extends Component {
    constructor(props){
        super(props)
            this.state={
                count:0
            }
        
    }
    incremnet=()=>{
        this.setState({count:this.state.count+1})
    }
    decremnt=()=>{
        if (this.state.count>0){
            this.setState({count:this.state.count-1})
        }
    }
    reset=()=>{
        this.setState({count:0})
    }
  render() {
    return (
      <div>
         <div className="card">
            <h1>State task using class Component </h1>
            <h2>Counter Application</h2>
            <p>Current Count</p>
            <h3>{this.state.count}</h3>
            <div className="btn">
            <button onClick={this.incremnet}>+ Incremnt</button>
            <button onClick={this.decremnt}>- Decremnt</button>
            <button onClick={this.reset}>Reset</button>
            </div>
        </div>
        <video src={demoVideo} controls width="500" />
      </div>
    )
  }
}

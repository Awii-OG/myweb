import './App.css';
import Exp from './Exp';
import School from './School';
import Moreinfo from './moreinfo';
import Ralph from './img/ralph.png'
import { Route } from 'react-router';
import React, { Component } from 'react';
import { BrowserRouter as Router, Switch, Link } from "react-router-dom"
import AboutMe from './AboutMe';




class App extends Component {
  render() {

    return (
      <Router>
        <div className="App">

          <Link to="/"><img src={Ralph} className="Rawr"  alt="HomePic" /></Link>

          <Link to="/ExpInfo"><button className="ExpButton">Experience</button></Link>

          <Link to="/Education"><button className="SchoolButton">Education</button></Link>

          <Link to="/Me"><button className="MeButton">Me</button></Link>

         
      
          < Moreinfo />

          <Switch>
          <Route path="/ExpInfo">
            <Exp />
          </Route>
          </Switch>

          <Switch>
          <Route path="/Education">
            <School />
          </Route>
          </Switch>

          <Switch>
          <Route path="/Me">
            <AboutMe />
          </Route>
          </Switch>        
      
      </div>
    </Router>

    );    
   
  }  

}


export default App;
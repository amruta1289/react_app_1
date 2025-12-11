import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Navbar extends Component {
  render() {
    return (
      <nav >
        <div className="container">
          <Link  to="/">
            Acme Staff Portal
          </Link>
          <button
           
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
          >
            <span  />
          </button>
          <div  id="navbarNav">
            <ul >
              <li >
                <Link  to="/">
                  Home
                </Link>
              </li>
              <li >
                <Link to="/report">
                  Report
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
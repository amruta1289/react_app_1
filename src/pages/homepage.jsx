import React from 'react';
import { Link } from 'react-router-dom';
import { useOktaAuth } from '@okta/okta-react';

const Homepage = () => {
  const { authState, oktaAuth } = useOktaAuth();

  // while authState is loading, match original behaviour of returning null
  if (!authState) return null;

  const authenticated = !!authState.isAuthenticated;

  const login = async () => {
    // redirect to Okta sign-in and return to root after login
    await oktaAuth.signInWithRedirect({ originalUri: '/' });
  };

  const logout = async () => {
    // sign out (options can be added if you need a post-logout redirect)
    await oktaAuth.signOut();
  };

  const mainContent = authenticated ? (
    <div>
      <p className="lead">
        You have entered the staff portal,{' '}
        <Link to="/report">click here</Link>
      </p>
      <button className="btn btn-light btn-lg" onClick={logout}>
        Logout
      </button>
    </div>
  ) : (
    <div>
      <p className="lead">
        If you are a staff member, please get your credentials from your
        supervisor
      </p>
      <button className="btn btn-dark btn-lg" onClick={login}>
        Login
      </button>
    </div>
  );

  return (
    <div className="jumbotron">
      <h1 className="display-4">Acme Staff Portal</h1>
      {mainContent}
    </div>
  );
};

export default Homepage;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import logo from "../assets/logonew.png";
// import market from "../assets/Maketing.svg";
// export function () {
//   const navigate = useNavigate();
// Homepage
//   // ✅ Hardcoded Market JSON
//   const marketResponse = {
//     code: 200,
//     data: [
//       { currency: "KES", id: 14, name: "Kenya - Colgate" },
//       { currency: "€", id: 13, name: "Netherlands - Elmex" },
//       { currency: "€", id: 12, name: "Netherlands - Colgate" },
//       { currency: "PLN", id: 11, name: "Poland - Meridol" },
//       { currency: "PLN", id: 10, name: "Poland - Elmex" },
//       { currency: "PLN", id: 9, name: "Poland - Colgate" },
//       { currency: "PLN", id: 8, name: "Poland - Palmolive" },
//       { currency: "€", id: 7, name: "France - Filorga" },
//       { currency: "€", id: 6, name: "France - Sanex" },
//       { currency: "CLP$", id: 5, name: "Chile - Elmex" },
//       { currency: "CLP$", id: 4, name: "Chile - Colgate" },
//       { currency: "€", id: 3, name: "Greece - Soupline" },
//       { currency: "€", id: 2, name: "Spain - Sanex" },
//       { currency: "€", id: 1, name: "France - Soupline" }
//     ],
//     status: "success"
//   };

//   // Market list from the hardcoded JSON
//   const markets = marketResponse.data;

//   // Default selected index = 0
//   const [selMarketIndex, setSelMarketIndex] = useState(0);

//   const handleMarketChange = (e) => {
//     const index = Number(e.target.value);
//     setSelMarketIndex(index);

//     console.log("Selected Index:", index);
//     console.log("Selected Market Object:", markets[index]);
//     console.log("Selected Market ID:", markets[index].id);
//   };

//   const navigateTo = (route) => {
//     navigate(`/${route}`);
//   };

//   return (
//     <div className="wrap">
//       <div className="header-wrap">
//         <div className="header">
//           <div className="logo">
//             <img src={logo} className="clogo" alt="logo" />
//             <span className="dashboard-title">Marketing Mix Model</span>
//           </div>

//           {/* Dropdown */}
//           <div className="dropdown-container">
//             <label>Select Market X Brand:</label>

//             <select
//               value={selMarketIndex}
//               onChange={handleMarketChange}
//               className="custom-select"
//             >
//               {markets.map((m, index) => (
//                 <option key={m.id} value={index}>
//                   {m.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//    <div class="hometitle">
//       Global Marketing Mix Modeling platform designed to analyze Marketing Mix Model output KPIs, evaluate performance of media plans and optimize media plans
//     </div>
//         {/* Navigation Cards Example */}
//         <div className="card-container">
//           <div className="card" onClick={() => navigateTo("reports")}>
//            <div class="bacg">
//     <div class="card-icon circle padding20">
//       <img src={market} alt="Reports Icon" />
//     </div>
//     <div class="border padding20"></div>
//     <div class="card-content pad">
//       <p>Analyze historical media performance by evaluating KPI outcomes and attributions.</p>
//     </div>
//    </div>
//       <h3>Marketing Mix Model Insights</h3> 
//           </div>

//           <div className="card" onClick={() => navigateTo("scenario-planner")}>
//             <h3>Scenario Planner</h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

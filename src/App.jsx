import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Security, SecureRoute, LoginCallback } from '@okta/okta-react';
import { oktaAuth } from "./oktaAuth";
import { ProtectedRoute } from "./ProtectedRoute";
import Homepage from './pages/homepage.jsx'
import Report from './pages/report.jsx'
import Navbar from './components/Layout/Navbar.jsx';
// import { Optimizer } from './pages/optimizer.jsx'
// import { Comparison } from './pages/comparison.jsx'
// import { Planner } from './pages/planner.jsx'

import './App.css'

// function onAuthRequired({ history }) {
//   history.push('/login');
// }

const restoreOriginalUri = async (_oktaAuth, originalUri) => {
  window.location.replace(originalUri || window.location.origin);
};
function App() {
  return (
    <Router>
      <Security
        oktaAuth={oktaAuth}
        restoreOriginalUri={restoreOriginalUri}
      >
        <div className="App">
          {/* <Navbar /> */}
          <div className="container">
           
              <Routes>
                <Route path="/" exact={true} element={
            <ProtectedRoute>
              <Homepage />
            </ProtectedRoute>
          } />
                {/* <SecureRoute path="/report" exact={true} element={<SecureRoute>
                  <Report />
                </SecureRoute>} />
                <Route
                  path="/login"
                  render={() => (
                    <Login baseUrl="integrator-4485885.okta.com" />
                  )}
                /> */}

                 <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          }
        />
                <Route path="/login/callback" element={<LoginCallback />} />
              </Routes>
            
          </div>
        </div>
      </Security>
    </Router>
  );
}

export default App

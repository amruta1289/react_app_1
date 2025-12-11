// ProtectedRoute.jsx
import React, { useEffect } from "react";
import { useOktaAuth } from "@okta/okta-react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const { oktaAuth, authState } = useOktaAuth();

  useEffect(() => {
    // If not authenticated, redirect to Okta login page
    if (authState && !authState.isAuthenticated) {
      oktaAuth.signInWithRedirect();
    }
  }, [authState, oktaAuth]);

  if (!authState || !authState.isAuthenticated) return null;

  return children;
};

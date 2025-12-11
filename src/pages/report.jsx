import React, { useEffect, useState } from "react";

export default function Report() {
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const tokenString = localStorage.getItem("okta-token-storage");
    if (!tokenString) return;

    try {
      const oktaToken = JSON.parse(tokenString);

      const name = oktaToken?.idToken?.claims?.name || "";
      const email = oktaToken?.idToken?.claims?.email || "";

      // Single setState → no cascading render warning
      setUser({ name, email });

    } catch (err) {
      console.error("Invalid OKTA token:", err);
    }
  }, []);

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <p>Email: {user.email}</p>
      <p>You have reached the authorized staff area of the portal</p>
    </div>
  );
}

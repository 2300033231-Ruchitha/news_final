import React, { useState } from "react";
import axios from "axios";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:7073/api/users/signin", {
        email,
        password,
      });

      alert(`Signed in as ${response.data.username || email}`);
      console.log("User data:", response.data);
    } catch (error) {
      console.error("Sign in failed:", error);
      alert("Sign in failed. Please check your credentials.");
    }
  };

  return (
    <form onSubmit={handleSignIn} style={{ padding: "20px" }}>
      <h2>Sign In</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <br />
      <button type="submit">Sign In</button>
    </form>
  );
};

export default SignIn;

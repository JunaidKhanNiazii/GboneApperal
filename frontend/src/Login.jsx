import React, { useState } from "react";
import { signInUser, googleSignIn } from "./authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await signInUser(email, password);
      console.log("User logged in:", user);
      alert("Login successful!");
    } catch (error) {
      console.error("Login error:", error.message);
      alert(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await googleSignIn();
      console.log("Google login successful:", user);
      alert("Google Sign-In successful!");
    } catch (error) {
      console.error("Google login error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="p-4 flex flex-col gap-2 max-w-sm mx-auto">
      <form onSubmit={handleLogin} className="flex flex-col gap-2">
        <input type="email" placeholder="Email" className="border p-2"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="border p-2"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="bg-green-500 text-white p-2 rounded">Login</button>
      </form>

      <button onClick={handleGoogleLogin} className="bg-red-500 text-white p-2 rounded mt-2">
        Sign in with Google
      </button>
    </div>
  );
}

export default Login;

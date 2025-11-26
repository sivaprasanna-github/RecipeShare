import React, { useState } from "react";
import API from "../api";
import { signInWithGoogle } from "../firebase";   // ⭐ Add this

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/recipes";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // ⭐ Google Login Handler
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;

      // Save to localStorage (no backend required)
      localStorage.setItem("user", JSON.stringify({
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      }));

      alert("Logged in as " + user.displayName);
      window.location.href = "/recipes";
    } catch (err) {
      console.error(err);
      alert("Google sign-in failed");
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={onSubmit}
        className="bg-white p-8 shadow-lg rounded-xl w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-4">Login</h2>

        <input
          className="w-full p-2 border rounded mb-3"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />

        <input
          className="w-full p-2 border rounded mb-3"
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>

        {/* ⭐ Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full mt-3 flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100"
        >
          <img
            src="https://w7.pngwing.com/pngs/882/225/png-transparent-google-logo-google-logo-google-search-icon-google-text-logo-business.png"
            className="w-5"
            alt="google"
          />
          Sign in with Google
        </button>

      </form>
    </div>
  );
}


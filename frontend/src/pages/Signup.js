import React, { useState } from "react";
import API from "../api";
import { signInWithGoogle } from "../firebase";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      alert("Signup successful! Please login.");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;

      // Save Google user locally
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
        })
      );

      alert("Signed up with Google as " + user.displayName);
      window.location.href = "/recipes";
    } catch (err) {
      console.error(err);
      alert("Google signup failed");
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={onSubmit}
        className="bg-white p-8 shadow-lg rounded-xl w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-4">Create Account</h2>

        <input
          className="w-full p-2 border rounded mb-3"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={onChange}
          required
        />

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
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Signup
        </button>

        {/* ⭐ Google Signup Button */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className="w-full mt-3 flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            className="w-5"
            alt="google"
          />
          Signup with Google
        </button>
      </form>
    </div>
  );
}

import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Name: ${form.name}, Email: ${form.email}`);
  };

  return (
    <div>
      <h2 className="text-2xl text-white font-bold mb-4 text-center">
        Sign Up
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="  border-white text-white placeholder:white w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className=" border-white text-white placeholder:white w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className=" border-white text-white placeholder:white w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className=" border-white text-white placeholder:white w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

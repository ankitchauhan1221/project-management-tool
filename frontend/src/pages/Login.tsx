import React from "react";
import { useForm } from "react-hook-form";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

type Form = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit } = useForm<Form>();
  const navigate = useNavigate();
  const { save } = useAuth();

  const onSubmit = async (data: Form) => {
    try {
      const res = await api.post("/auth/login", data);
      save(res.data.user, res.data.token);
      navigate("/");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("email")} placeholder="Email" className="w-full p-2 border rounded" />
        <input {...register("password")} type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-sky-600 text-white p-2 rounded">Login</button>
      </form>
      <p className="mt-3 text-sm">No account? <Link to="/register" className="text-sky-600">Register</Link></p>
    </div>
  );
}

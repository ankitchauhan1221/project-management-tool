import React from "react";
import { useForm } from "react-hook-form";
import api from "../api";
import { useNavigate } from "react-router-dom";

type Form = { email: string; password: string; name?: string };

export default function Register() {
  const { register, handleSubmit } = useForm<Form>();
  const navigate = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      await api.post("/auth/register", data);
      alert("Registered, please login");
      navigate("/login");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("name")} placeholder="Name (optional)" className="w-full p-2 border rounded" />
        <input {...register("email")} placeholder="Email" className="w-full p-2 border rounded" />
        <input {...register("password")} type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-sky-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}

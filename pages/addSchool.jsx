"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => formData.append(key, data[key]));

    const res = await fetch("/api/schools/add", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    setMessage(result.message || result.error);
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" encType="multipart/form-data">
        <input {...register("name", { required: true })} placeholder="School Name" className="w-full border p-2" />
        {errors.name && <p className="text-red-500">Name is required</p>}

        <input {...register("address", { required: true })} placeholder="Address" className="w-full border p-2" />
        <input {...register("city", { required: true })} placeholder="City" className="w-full border p-2" />
        <input {...register("state", { required: true })} placeholder="State" className="w-full border p-2" />

        <input {...register("contact", { required: true, pattern: /^[0-9]+$/ })} placeholder="Contact Number" className="w-full border p-2" />
        {errors.contact && <p className="text-red-500">Valid contact number required</p>}

        <input type="email" {...register("email_id", { required: true })} placeholder="Email" className="w-full border p-2" />
        {errors.email_id && <p className="text-red-500">Valid email required</p>}

        <input type="file" {...register("image", { required: true })} accept="image/*" className="w-full" />
        
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">Submit</button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
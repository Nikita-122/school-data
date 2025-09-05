"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/schools/get")
      .then((res) => res.json())
      .then((data) => setSchools(data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Schools</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="border rounded-lg shadow p-4">
            <img src={school.image} alt={school.name} className="h-40 w-full object-cover rounded" />
            <h2 className="text-lg font-semibold mt-2">{school.name}</h2>
            <p className="text-sm text-gray-600">{school.address}</p>
            <p className="text-sm font-medium">{school.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
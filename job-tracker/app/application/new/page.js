"use client";

import { useState } from "react";
import { addApplication } from "@/lib/firestore";
import { useRouter } from "next/navigation";

export default function NewApplication() {

  const router = useRouter();

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied"
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await addApplication(form);

      alert("Application added!");

      router.push("/dashboard");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div className="p-10">

      <h1>Add Job Application</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">

        <input
          placeholder="Company"
          className="border p-2"
          onChange={(e)=>setForm({...form, company: e.target.value})}
        />

        <input
          placeholder="Role"
          className="border p-2"
          onChange={(e)=>setForm({...form, role: e.target.value})}
        />

        <select
          className="border p-2"
          onChange={(e)=>setForm({...form, status: e.target.value})}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button className="bg-blue-500 text-white p-2">
          Save Application
        </button>

      </form>

    </div>
  );
}

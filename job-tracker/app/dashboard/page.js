"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getApplications } from "@/lib/firestore";

export default function Dashboard() {

  const { user } = useAuth();
  const router = useRouter();
  const [applications, setApplications] = useState([]);

  useEffect(() => {

    if (!user) {
      router.push("/login");
      return;
    }

    const fetchData = async () => {
      const data = await getApplications();
      setApplications(data);
    };

    fetchData();

  }, [user]);

  if (!user) return <p>Loading...</p>;

  return (

    <div className="p-10">

      <h1 className="text-2xl font-bold mb-5">
        Welcome {user.email}
      </h1>

      <button
        onClick={()=>router.push("/application/new")}
        className="bg-green-500 text-white p-2 mb-5"
      >
        Add Application
      </button>

      {applications.map(app => (

        <div key={app.id} className="border p-3 mb-3">

          <h2>{app.company}</h2>
          <p>{app.role}</p>
          <span>{app.status}</span>

        </div>

      ))}

    </div>

  );
}

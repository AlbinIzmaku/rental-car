"use client";

import { useEffect, useState } from "react";
import api from "@/app/services/api";

export default function TestApiPage() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await api.get("/cars");

        setMessage("Backend connected successfully!");
        console.log(response.data);
      } catch (error) {
        console.error(error);
        setMessage("Could not connect to backend.");
      }
    };

    testConnection();
  }, []);

  return <h1>{message}</h1>;
}

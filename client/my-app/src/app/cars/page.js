"use client";

import CarCard from "@/components/CarCard";
import { getCars } from "@/services/carService";
import { useEffect, useState } from "react";

export default function CarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await getCars();

        setCars(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load cars.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);
  console.log(cars);

  if (loading) {
    return <h4 className="py-20 text-center">Loading cars...</h4>;
  }

  if (error) {
    return <h4 className="py-20 text-center text-red-500">{error}</h4>;
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 ">
      <div className="mb-8">
        <h2 className="text-center">
          Explore our cars
        </h2>
      </div>

      {cars.length === 0 ? (
        <h4>No cars available.</h4>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}
    </section>
  );
}

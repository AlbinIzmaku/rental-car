"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import Label from "@/components/Label";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useForm } from "react-hook-form";
import ErrorMessage from "@/components/ErrorMessage";

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const router = useRouter();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (formData) => {
    try {
      setError("");

      const { confirmPassword, ...userData } = formData;

      await registerUser(userData);

      router.push("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl  p-8 shadow-md">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Create an Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <Label>Name</Label>
            <Input
              type="text"
              {...register("name", {
                required: "Name is required",
              })}
            />
            {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              {...register("email", {
                required: "Email is required",
              })}
            />
            {errors.email && (
              <ErrorMessage>{errors.email.message}</ErrorMessage>
            )}
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must contain at least 8 characters",
                },
              })}
            />
            {errors.password && (
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registring..." : "Register"}
          </Button>
        </form>
      </div>
    </div>
  );
}

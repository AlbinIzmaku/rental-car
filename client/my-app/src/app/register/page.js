"use client";

import Input from "@/components/Input";
import Label from "@/components/Label";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl  p-8 shadow-md">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Create an Account
        </h1>

        <form className="space-y-5">
          <div>
            {/* <label className="mb-2 block font-medium">Name</label> */}

            {/* <input
              className="w-full rounded-lg border p-3 outline-none focus:boder-blue-500"
              placeholder="Enter your name"
            /> */}
            <Label>Email</Label>
            <Input/>
            {/* error message to do */}
          </div>

          <div>
            <label className="mb-2 block font-medium">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              placeholder="Enter your email"
            />
            {/* error message to do */}
          </div>

          <div>
            <label className="mb-2 block font-medium">Password</label>
            <input
              type="password"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              placeholder="Create a password"
            />
            {/* error message to do */}
          </div>

          <div>
            <label className="mb-2 block font-medium">Confirm Password</label>
            <input
              type="password"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              placeholder="Confirm your password"
            />
            {/* error message to do */}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

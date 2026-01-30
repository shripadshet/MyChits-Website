import React from "react";

export default function Login() {
  return (
   <section className="w-full min-h-[60dvh] bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-blue-900">
            Login
          </h1>
          <p className="mt-2 text-gray-600 text-sm">
            Welcome back! Please login to your account.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Email / Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email or Mobile Number
            </label>
            <input
              type="text"
              placeholder="Enter your email or mobile"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a
              href="#"
              className="text-sm text-orange-500 hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-orange-400 text-white py-2 rounded-full hover:bg-orange-600 transition font-medium"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="#" className="text-blue-600 font-medium hover:underline">
            Register
          </a>
        </div>

      </div>
    </section>
  );
}

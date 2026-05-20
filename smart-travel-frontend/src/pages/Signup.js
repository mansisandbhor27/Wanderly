import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSignup =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(
          "http://localhost:5000/api/auth/signup",
          {
            name,
            email,
            password,
          }
        );

        alert(
          "Account Created 😎🔥"
        );

        navigate("/login");

      } catch (error) {

        alert(
          "Signup Failed 😭"
        );

      }

    };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-black">

      {/* BG IMAGE */}
      <img
        src="https://www.shutterstock.com/image-photo/forest-background-misty-green-sunlight-600nw-2577989363.jpg"
        alt="travel"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/55" />

      {/* LEFT CONTENT */}
      <div className="relative z-10 hidden w-1/2 flex-col justify-center px-20 text-white lg:flex">

        <p className="mb-5 text-sm uppercase tracking-[6px] text-white/70">

          Join Wanderly

        </p>

        <h1 className="max-w-xl text-7xl font-semibold leading-tight">

          Start Your
          Dream Journey 🌍

        </h1>

        <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/80">

          Discover hidden destinations,
          plan cinematic adventures,
          and create unforgettable travel memories.

        </p>

        <div className="mt-10 flex gap-4 text-5xl">

          <span>🏔️</span>
          <span>🌊</span>
          <span>🚗</span>
          <span>✈️</span>

        </div>

      </div>

      {/* RIGHT FORM */}
      <div className="relative z-10 flex w-full items-center justify-center px-6 lg:w-1/2">

        <div className="w-full max-w-md rounded-[40px] border border-white/20 bg-white/10 p-10 backdrop-blur-2xl">

          <div className="mb-10 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-4xl text-white">

              🌍

            </div>

            <h2 className="mt-6 text-5xl font-semibold text-white">

              Create Account

            </h2>

            <p className="mt-3 text-white/70">

              Begin your travel experience

            </p>

          </div>

          <form
            onSubmit={handleSignup}
            className="space-y-6"
          >

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-white outline-none placeholder:text-white/60 transition-all focus:scale-[1.02]"
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-white outline-none placeholder:text-white/60 transition-all focus:scale-[1.02]"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-white outline-none placeholder:text-white/60 transition-all focus:scale-[1.02]"
            />

            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-[#2c3930] to-[#3f4f44] py-5 text-lg font-semibold text-white transition-all hover:scale-[1.02]"
            >

              Create Account

            </button>

          </form>

          <p className="mt-8 text-center text-white/70">

            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-white"
            >

              Login

            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;
import React, { useState } from "react";
import {
  Link,
useLocation
} from "react-router-dom";


function Navbar() {
  const username =
  sessionStorage.getItem(
    "username"
  ) || "Traveler";

  const profileLetter =
  username
    ? username.charAt(0).toUpperCase()
    : "T";

  const [mobileMenu, setMobileMenu] =
  useState(false);

  const [profileOpen, setProfileOpen] =
  useState(false);

  const location = useLocation();
 

  const logout = () => {

  localStorage.clear();

  sessionStorage.clear();

  window.location.href =
  "/login";

};

  const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Hidden Places", path: "/places" },
    { name: "Planner", path: "/planner" },
    { name: "Budget", path: "/budget" },
    { name: "Map", path: "/map" },
    
  ];

  return (
   <nav className="fixed left-1/2 top-4 z-[9999] w-[95%] max-w-7xl -translate-x-1/2">
<div className="flex items-center justify-between rounded-full bg-[#c9c2b8] px-8 py-3 border-0  ring-0">

        {/* LOGO */}
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg text-white">

            ✈️

          </div>

          <div>

           <h1 className="text-2xl font-bold text-white">

              Wanderly

            </h1>

            <p className="text-sm text-white/70">

              Explore Beautifully

            </p>

          </div>

        </div>

        {/* NAV LINKS */}
<div className="hidden items-center justify-center gap-8 lg:flex">

          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`rounded-full px-6 py-3 text-xl font-semibold transition-all ${
                location.pathname === item.path
                  ? "bg-white text-[#111827]"
                  : "text-white/90 hover:bg-white/30"
              }`}
            >

              {item.name}

            </Link>
          ))}

        </div>

        {/* RIGHT BUTTONS */}
        <button
  onClick={() =>
    setMobileMenu(
      !mobileMenu
    )
  }
  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl text-white lg:hidden"
>

  ☰

</button>
        <div className="ml-6 flex items-center gap-4">

          <div className="relative ">

  <button
  onClick={() =>
    setProfileOpen(
      !profileOpen
    )
  }
  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-base font-semibold text-[#111827]"
>

  {profileLetter}

</button>

  {/* DROPDOWN */}
  {profileOpen && (

 <div className="absolute right-0 top-16 z-[9999] w-56 rounded-[25px] bg-white p-4 ">

    <p className="mb-4 text-sm uppercase tracking-[3px] text-[#7c7c7c]">

      Account

    </p>
    <p className="mb-5 text-lg font-semibold text-[#1f2937]">

  Hi, {username} 😎

</p>

    <div className="space-y-3">

      <Link
        to="/my-trips"
        className="block rounded-xl px-4 py-3 transition-all hover:bg-[#f3f4f6]"
      >

        ❤️ My Trips
      </Link>

      <Link
        to="/favorites"
        className="block rounded-xl px-4 py-3 transition-all hover:bg-[#f3f4f6]"
      >

        ⭐ Favorites

      </Link>

      <button
        onClick={logout}
        className="w-full rounded-xl px-4 py-3 text-left transition-all hover:bg-[#f3f4f6]"
      >

        🚪 Logout

      </button>

    </div>

  </div>

)}
</div>

        </div>

      </div>
{mobileMenu && (

  <div className="fixed left-1/2 top-24 z-50 w-[92%] max-w-md -translate-x-1/2 rounded-[35px] bg-white p-6  lg:hidden">

    <div className="space-y-4">

      {navItems.map((item) => (

        <Link
          key={item.path}
          to={item.path}
          onClick={() =>
            setMobileMenu(false)
          }
          className="block rounded-2xl px-5 py-4 text-lg font-medium text-[#1f2937] transition-all hover:bg-[#f3f4f6]"
        >

          {item.name}

        </Link>

      ))}

    </div>

  </div>

)}
    </nav>
  );
}

export default Navbar;
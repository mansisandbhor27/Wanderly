import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useEffect } from "react";

function HomePage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const plannedTrip =
  JSON.parse(localStorage.getItem("plannedTrip"));

const trips = plannedTrip ? [plannedTrip] : [];

const totalBudget =
trips.reduce(
  (total, trip) =>
    total +
    Number(trip?.budget || 0),
  0
);

const [favorites, setFavorites] =
useState([]);

useEffect(() => {

  const fetchFavorites =
  async () => {

    try {

      const user =
      JSON.parse(
        localStorage.getItem("user")
      );

      const response =
      await axios.get(

        `http://localhost:5000/api/favorites/${user.email}`

      );

      setFavorites(
        response.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  fetchFavorites();

}, []);

  const places = [
    "Kasol",
    "Kashmir",
    "Manali",
    "Malshej Ghat",
    "Leh Ladakh",
    "Alleppey",
    "Pondicherry",
    "Gokarna",
  ];

  const filteredPlaces = places.filter((place) =>
    place.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = () => {
    const formattedSearch = search
      .toLowerCase()
      .replace(/\s/g, "");

    if (formattedSearch) {
      navigate(`/places/${formattedSearch}`);
    }
  };

  const destinations = [
    {
      title: "Swiss Alps",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      subtitle: "Snow • Mountains • Nature",
    },
    {
      title: "Maldives",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      subtitle: "Luxury • Beaches • Sunset",
    },
    {
      title: "Bali",
      image:
        "https://images.unsplash.com/photo-1519046904884-53103b34b206",
      subtitle: "Cafes • Culture • Escape",
    },
  ];

  const experiences = [
    {
      title: "Mountain Escapes",
      emoji: "🏔️",
    },
    {
      title: "Beach Vibes",
      emoji: "🌊",
    },
    {
      title: "Road Trips",
      emoji: "🚗",
    },
    {
      title: "Hidden Cafes",
      emoji: "☕",
    },
  ];

  return (
    <div className="bg-[#f7f4ee] text-[#1f2937]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative h-screen overflow-hidden">

        {/* BG IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Travel"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/45" />

        {/* CONTENT */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

          <p className="mb-5 text-sm uppercase tracking-[6px] text-white/70">

            Discover The World

          </p>

          <h1 className="max-w-6xl text-5xl font-semibold leading-tight md:text-7xl">

            Travel Beyond
            <br />
            Ordinary Places

          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">

            Explore cinematic destinations,
            hidden escapes, and unforgettable journeys crafted
            for dreamers.

          </p>

          {/* SEARCH */}
          <div className="relative mt-10 w-full max-w-3xl">

            <div className="flex flex-col gap-4 rounded-[30px] border border-white/20 bg-white/10 p-5 backdrop-blur-xl md:flex-row">

              <input
                type="text"
                placeholder="Search Kashmir, Manali, Gokarna..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="flex-1 rounded-2xl bg-white/10 px-6 py-4 text-white placeholder:text-white/60 outline-none"
              />

              <button
                onClick={handleSearch}
                className="rounded-2xl bg-white px-8 py-4 font-medium text-black transition-all hover:scale-[1.02]"
              >

                Explore

              </button>

            </div>

            {/* SUGGESTIONS */}
            {search && filteredPlaces.length > 0 && (
              <div className="absolute left-0 right-0 top-[110%] z-50 overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl">

                {filteredPlaces.map((place, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      const slug = place
                        .toLowerCase()
                        .replace(/\s/g, "");

                      navigate(`/places/${slug}`);
                    }}
                    className="w-full border-b border-white/10 px-6 py-4 text-left text-white transition-all hover:bg-white/10"
                  >

                    {place}

                  </button>
                ))}

              </div>
            )}

          </div>

        </div>

      </section>

{/* STATS SECTION */}


<section className="mx-auto max-w-[1500px] px-6 py-16">

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

    <div className="rounded-[30px] bg-white p-8">

      <p className="text-sm uppercase tracking-[3px] text-[#7c7b75]">
        Total Trips
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        {trips.length}
      </h2>

    </div>

    <div className="rounded-[30px] bg-white p-8">

      <p className="text-sm uppercase tracking-[3px] text-[#7c7b75]">
        Total Budget
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        ₹{totalBudget}
      </h2>

    </div>

    <div className="rounded-[30px] bg-white p-8">

      <p className="text-sm uppercase tracking-[3px] text-[#7c7b75]">
        Favorite Place
      </p>

      <h2 className="mt-4 text-3xl font-bold">
       {favorites[0]?.title || "Not Selected"}
      </h2>

    </div>

    <div className="rounded-[30px] bg-white p-8">

      <p className="text-sm uppercase tracking-[3px] text-[#7c7b75]">
        AI Trips Planned
      </p>

      <h2 className="mt-4 text-5xl font-bold">
       {favorites.length}
      </h2>

    </div>

  </div>

</section>
      {/* DESTINATIONS */}
      <section className="mx-auto max-w-[1500px] px-6 py-24">

        <div className="mb-12 flex items-end justify-between">

          <div>

            <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">

              Popular Destinations

            </p>

            <h2 className="mt-3 text-5xl font-semibold tracking-tight">

              Places That Feel
              <br />
              Unreal

            </h2>

          </div>

          <Link to="/places">

            <button className="rounded-full border border-[#d6d3d1] px-6 py-3 text-sm font-medium transition-all hover:bg-[#ece7df]">

              View All

            </button>

          </Link>

        </div>

        {/* CARDS */}
        <div className="grid gap-8 lg:grid-cols-3">

          {destinations.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[35px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-2"
            >

              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[450px] w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 text-white">

                  <h3 className="text-4xl font-semibold tracking-tight">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-white/80">

                    {item.subtitle}

                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* EXPERIENCES */}
      <section className="bg-[#ece7df] py-24">

        <div className="mx-auto max-w-[1500px] px-6">

          <div className="mb-14 text-center">

            <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">

              Choose Your Mood

            </p>

            <h2 className="mt-3 text-5xl font-semibold tracking-tight">

              Travel Experiences

            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {experiences.map((item, index) => (
              <div
                key={index}
                className="rounded-[30px] bg-[#f8f6f1] p-10 text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-2"
              >

                <div className="text-6xl">

                  {item.emoji}

                </div>

                <h3 className="mt-6 text-2xl font-semibold">

                  {item.title}

                </h3>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#2c3930] py-28 text-white">

        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">

          <p className="text-sm uppercase tracking-[5px] text-white/60">

            Ready For Your Next Escape?

          </p>

          <h2 className="mt-5 text-6xl font-semibold leading-tight">

            Start Planning
            <br />
            Beautiful Journeys

          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/70">

            Create meaningful travel experiences,
            track your adventures,
            and explore the world beautifully.

          </p>

        </div>

      </section>

    </div>
  );
}

export default HomePage;
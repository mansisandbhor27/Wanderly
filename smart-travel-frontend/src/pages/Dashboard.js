import React from "react";

function HomePage() {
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

      {/* HERO */}
      <section className="relative h-screen overflow-hidden">

        {/* BACKGROUND IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="Travel"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40" />

        {/* CONTENT */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

          <p className="mb-5 text-sm uppercase tracking-[6px] text-white/70">
            Discover The World
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight md:text-7xl">

            Travel Beyond
            <br />
            Ordinary Places

          </h1>

          <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">

            Explore cinematic destinations,
            hidden escapes, and unforgettable
            journeys crafted for dreamers.

          </p>

          {/* SEARCH BOX */}
          <div className="mt-10 flex w-full max-w-3xl flex-col gap-4 rounded-[30px] border border-white/20 bg-white/10 p-5 backdrop-blur-xl md:flex-row">

            <input
              type="text"
              placeholder="Where do you want to go?"
              className="flex-1 rounded-2xl bg-white/10 px-6 py-4 text-white placeholder:text-white/60 outline-none"
            />

            <button className="rounded-2xl bg-white px-8 py-4 font-medium text-black transition-all hover:scale-[1.02]">

              Explore

            </button>

          </div>

        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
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

          <button className="hidden rounded-full border border-[#d6d3d1] px-6 py-3 text-sm text-[#44403c] transition-all hover:bg-white md:block">

            View All

          </button>

        </div>

        {/* CARDS */}
        <div className="grid gap-8 lg:grid-cols-3">

          {destinations.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[35px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-2"
            >

              {/* IMAGE */}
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

      {/* EXPERIENCE SECTION */}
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

          {/* EXPERIENCE CARDS */}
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

      {/* FEATURE SECTION */}
      <section className="mx-auto max-w-[1500px] px-6 py-24">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="overflow-hidden rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.1)]">

            <img
              src="https://images.unsplash.com/photo-1493558103817-58b2924bce98"
              alt="Travel"
              className="h-full w-full object-cover"
            />

          </div>

          {/* RIGHT CONTENT */}
          <div>

            <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">
              Why Travel With Us
            </p>

            <h2 className="mt-4 text-5xl font-semibold leading-tight tracking-tight">

              Every Journey
              <br />
              Should Feel Personal

            </h2>

            <p className="mt-8 text-lg leading-relaxed text-[#57534e]">

              Discover hidden destinations,
              organize unforgettable trips,
              and experience travel with a calm,
              cinematic planning experience designed
              for modern explorers.

            </p>

            <div className="mt-10 flex gap-4">

              <button className="rounded-full bg-[#2c3930] px-8 py-4 text-white transition-all hover:bg-[#3f4f44]">

                Start Exploring

              </button>

              <button className="rounded-full border border-[#d6d3d1] bg-white px-8 py-4 text-[#44403c] transition-all hover:bg-[#f5f5f4]">

                Learn More

              </button>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER CTA */}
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

          <button className="mt-10 rounded-full bg-white px-10 py-5 text-lg font-medium text-[#2c3930] transition-all hover:scale-[1.02]">

            Begin Your Journey

          </button>

        </div>
      </section>

    </div>
  );
}

export default HomePage;
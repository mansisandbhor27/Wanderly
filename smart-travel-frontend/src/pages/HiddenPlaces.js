import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function HiddenPlaces() {
const saveToFavorites =
async (place) => {

  try {

    const user =
    JSON.parse(

      localStorage.getItem(
        "user"
      )

    );

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.post(

      "http://localhost:5000/api/favorites/add",

      {

        title:
        place.name,

        image:
        place.image,

        location:
        place.description,

        userEmail:
        user.email

      },

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    alert(
      "Added To Favorites 😎🔥"
    );

  } catch (error) {

    console.log(error);

    alert(
      "Failed 😭"
    );

  }

};
  const [activeFilter, setActiveFilter] =
    useState("All");
   const [searchTerm, setSearchTerm] =
  useState("");

  const filters = [
    "All",
    "Mountains",
    "Beaches",
    "Nature",
    "Road Trips",
    "Luxury",
  ];

  const places = [
    {
      title: "Kasol",
      slug: "kasol",
      location: "Himachal Pradesh",
      category: "Mountains",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

      description:
        "Discover hidden cafes, peaceful riverside spots, and secret Himalayan trails away from crowded tourist areas.",

      rating: "4.8",
      budget: "₹8k - ₹15k",
      bestTime: "Oct - March",

      hiddenSpot:
        "Secret riverside cafe near Chalal village",
    },

    {
      title: "Malshej Ghat",
      slug: "malshejghat",
      location: "Maharashtra",
      category: "Nature",
      image:
        "https://res.cloudinary.com/dyiffrkzh/image/upload/c_fill,f_auto,fl_progressive.strip_profile,g_center,h_400,q_auto,w_700/v1698732963/bbj/bywo2yvgxsh0wfzrqqis.jpg",

      description:
        "Foggy mountain roads, hidden waterfalls, abandoned tunnels, and peaceful monsoon escapes.",

      rating: "4.9",
      budget: "₹3k - ₹7k",
      bestTime: "June - Sept",

      hiddenSpot:
        "Hidden waterfall trail behind Pimpalgaon road",
    },

    {
      title: "Leh Ladakh",
      slug: "lehladakh",
      location: "Ladakh",
      category: "Road Trips",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

      description:
        "Epic mountain roads, secret monasteries, hidden viewpoints, and unforgettable roadtrip landscapes.",

      rating: "5.0",
      budget: "₹20k - ₹35k",
      bestTime: "May - Sept",

      hiddenSpot:
        "Abandoned mountain road near Alchi village",
    },

    {
      title: "Manali",
      slug: "manali",
      location: "Himachal Pradesh",
      category: "Mountains",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQZV2iSY6QOCC3u629ibl_aoPcEV5ApowZMw&s",

      description:
        "Explore hidden villages, snowy forest roads, riverside cafes, and peaceful mountain sunsets.",

      rating: "4.9",
      budget: "₹12k - ₹25k",
      bestTime: "Oct - Feb",

      hiddenSpot:
        "Secret snow viewpoint near Sethan village",
    },

    {
      title: "Kashmir",
      slug: "kashmir",
      location: "Jammu & Kashmir",
      category: "Mountains",
      image:
        "https://images.unsplash.com/photo-1595815771614-ade9d652a65d",

      description:
        "Hidden alpine lakes, quiet valleys, local Kashmiri cafes, and cinematic mountain scenery.",

      rating: "5.0",
      budget: "₹20k - ₹40k",
      bestTime: "April - Oct",

      hiddenSpot:
        "Hidden valley route near Pahalgam forests",
    },

    {
      title: "Alleppey",
      slug: "alleppey",
      location: "Kerala",
      category: "Nature",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",

      description:
        "Discover peaceful backwaters, hidden canals, floating cafes, and calm sunset boat rides.",

      rating: "4.8",
      budget: "₹12k - ₹22k",
      bestTime: "Sept - March",

      hiddenSpot:
        "Secret backwater route used by local fishermen",
    },

    {
      title: "Gokarna",
      slug: "gokarna",
      location: "Karnataka",
      category: "Beaches",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

      description:
        "Hidden beaches, cliffside cafes, peaceful sunsets, and quiet coastal roads.",

      rating: "4.7",
      budget: "₹10k - ₹18k",
      bestTime: "Nov - Feb",

      hiddenSpot:
        "Secret sunset point near Paradise Beach",
    },

    {
      title: "Pondicherry",
      slug: "pondicherry",
      location: "Tamil Nadu",
      category: "Nature",
      image:
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98",

      description:
        "French-style hidden streets, artistic cafes, peaceful beaches, and slow travel vibes.",

      rating: "4.7",
      budget: "₹8k - ₹18k",
      bestTime: "Oct - March",

      hiddenSpot:
        "Hidden French cafe street near White Town",
    },
  ];

  const filteredPlaces =
  places.filter((place) => {

    const matchesFilter =
      activeFilter === "All"
        ? true
        : place.category === activeFilter;

    const matchesSearch =
      place.title
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    return (
      matchesFilter &&
      matchesSearch
    );
  });
  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1f2937]">

      {/* HERO */}
      <section className="relative h-[90vh] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
          alt="Hidden Places"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

          <p className="mb-5 text-sm uppercase tracking-[6px] text-white/70">

            Hidden Discoveries

          </p>

          <h1 className="max-w-6xl text-5xl font-semibold leading-tight md:text-7xl">

            Explore Places
            <br />
            Tourists Usually Miss

          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">

            Discover secret cafes, hidden waterfalls,
            quiet mountain roads, local viewpoints,
            and cinematic places beyond ordinary travel.

          </p>

        </div>

      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-[1500px] px-6 py-20">

        {/* TOP */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">

              Curated Hidden Escapes

            </p>

            <h2 className="mt-3 text-5xl font-semibold tracking-tight">

              Discover Hidden Places

            </h2>

          </div>

          {/* SEARCH */}
          <div className="flex w-full max-w-xl items-center gap-3 rounded-full border border-[#e7e5e4] bg-white/80 px-6 py-4 backdrop-blur-xl shadow-sm">

           <input
  type="text"
  placeholder="Search hidden destinations..."
  value={searchTerm}
  onChange={(e) =>
    setSearchTerm(e.target.value)
  }
  className="w-full bg-transparent outline-none placeholder:text-[#9ca3af]"
/>

            <button className="rounded-full bg-[#2c3930] px-6 py-2 text-sm text-white transition-all hover:bg-[#3f4f44]">

              Search

            </button>

          </div>

        </div>

        {/* FILTERS */}
        <div className="mt-10 flex flex-wrap gap-3">

          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() =>
                setActiveFilter(filter)
              }
              className={`rounded-full px-6 py-3 text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-[#2c3930] text-white"
                  : "border border-[#e7e5e4] bg-white text-[#44403c] hover:bg-[#f5f5f4]"
              }`}
            >
              {filter}
            </button>
          ))}

        </div>

        {/* GRID */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">

          {filteredPlaces.map((place, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[35px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-2"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden">

                <img
                  src={place.image}
                  alt={place.title}
                  className="h-[420px] w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full bg-white/20 px-4 py-2 text-sm text-white backdrop-blur-xl">

                  {place.category}

                </div>

                <div className="absolute bottom-0 left-0 p-7 text-white">

                  <p className="text-sm text-white/70">

                    📍 {place.location}

                  </p>

                  <h3 className="mt-2 text-4xl font-semibold tracking-tight">

                    {place.title}

                  </h3>

                  <p className="mt-3 max-w-md leading-relaxed text-white/80">

                    {place.description}

                  </p>

                </div>

              </div>

              {/* DETAILS */}
              <div className="p-7">

                <div className="rounded-3xl bg-[#f7f4ee] p-5">

                  <p className="text-xs uppercase tracking-[4px] text-[#7c7b75]">

                    Hidden Discovery

                  </p>

                  <p className="mt-3 leading-relaxed text-[#44403c]">

                    ✨ {place.hiddenSpot}

                  </p>

                </div>

                {/* STATS */}
                <div className="mt-6 grid grid-cols-3 gap-4">

                  <div>

                    <p className="text-xs uppercase tracking-[3px] text-[#9ca3af]">

                      Rating

                    </p>

                    <h4 className="mt-2 text-xl font-semibold">

                      ⭐ {place.rating}

                    </h4>

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-[3px] text-[#9ca3af]">

                      Budget

                    </p>

                    <h4 className="mt-2 text-lg font-semibold">

                      {place.budget}

                    </h4>

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-[3px] text-[#9ca3af]">

                      Best Time

                    </p>

                    <h4 className="mt-2 text-lg font-semibold">

                      {place.bestTime}

                    </h4>

                  </div>

                </div>

               {/* BUTTONS */}
<div className="mt-8 flex gap-4">

  <Link
    to={`/places/${place.slug}`}
    className="flex-1"
  >

    <button className="w-full rounded-full bg-[#2c3930] py-4 text-white transition-all hover:bg-[#3f4f44]">

      Explore Hidden Gems

    </button>

  </Link>

  <button
    onClick={() =>
      saveToFavorites({
        name: place.title,
        image: place.image,
        description:
          place.description,
      })
    }
    className="rounded-full border border-[#d6d3d1] px-6 text-xl transition-all hover:bg-[#f5f5f4]"
  >

    ❤️

  </button>

</div>

              </div>

            </div>
          ))}

        </div>

      </section>
    </div>
  );
}

export default HiddenPlaces;
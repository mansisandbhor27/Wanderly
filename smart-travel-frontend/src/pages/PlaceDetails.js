import React from "react";
import { useParams } from "react-router-dom";

function PlaceDetails() {
  const { id } = useParams();

  const places = {
    kasol: {
      title: "Kasol",
      location: "Himachal Pradesh",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

      description:
        "Kasol is a peaceful Himalayan escape known for hidden cafes, riverside walks, pine forests, and secret mountain trails.",

      budget: "₹8k - ₹15k",
      rating: "4.8",
      bestTime: "Oct - March",

      food: [
        "Moon Dance Cafe",
        "Jim Morrison Cafe",
        "Evergreen Cafe",
      ],

      stay: [
        "Nomads Hostel",
        "Woodland Stay",
        "Himalayan Resort",
      ],

      attractions: [
        "Chalal Village",
        "Tosh",
        "Kheerganga",
      ],

      hiddenGems: [
        {
          title: "Secret Riverside Cafe",
          location: "Near Chalal Bridge",
          description:
            "A hidden riverside cafe surrounded by pine forests and peaceful mountain vibes.",
        },

        {
          title: "Hidden Forest Trail",
          location: "Old Kasol Route",
          description:
            "A quiet walking trail used mostly by locals and long-stay travelers.",
        },

        {
          title: "Sunrise Viewpoint",
          location: "Upper Tosh Hills",
          description:
            "A peaceful sunrise spot with foggy Himalayan mountain views.",
        },
      ],
    },

    malshejghat: {
      title: "Malshej Ghat",
      location: "Maharashtra",
      image:
        "https://im.whatshot.in/img/2020/Aug/8158b27a9ec7c1b96faed1408c1b5374-1598845319.jpg",

      description:
        "Malshej Ghat is famous for foggy roads, hidden waterfalls, mountain tunnels, and cinematic monsoon drives.",

      budget: "₹3k - ₹7k",
      rating: "4.9",
      bestTime: "June - Sept",

      food: [
        "Mountain Tapri",
        "Local Chai Point",
        "Highway Cafe",
      ],

      stay: [
        "MTDC Resort",
        "Hill Stay",
        "Nature Camp",
      ],

      attractions: [
        "Harishchandragad",
        "Hidden Waterfalls",
        "Mountain Tunnel",
      ],

      hiddenGems: [
        {
          title: "Secret Waterfall Trail",
          location: "Behind Pimpalgaon Route",
          description:
            "A hidden waterfall route known mostly by local bikers and trekkers.",
        },

        {
          title: "Fog Viewpoint",
          location: "Upper Ghat Section",
          description:
            "A cinematic foggy mountain viewpoint perfect during monsoon mornings.",
        },

        {
          title: "Abandoned Tunnel",
          location: "Old Road Route",
          description:
            "A hidden tunnel route surrounded by greenery and waterfalls.",
        },
      ],
    },

    lehladakh: {
      title: "Leh Ladakh",
      location: "Ladakh",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

      description:
        "Leh Ladakh offers dramatic mountain roads, hidden monasteries, high-altitude lakes, and unforgettable roadtrip experiences.",

      budget: "₹20k - ₹35k",
      rating: "5.0",
      bestTime: "May - Sept",

      food: [
        "Namza Cafe",
        "Tibetan Kitchen",
        "Lehvenda Cafe",
      ],

      stay: [
        "Mountain Camp",
        "Nomadic Hostel",
        "Ladakh Residency",
      ],

      attractions: [
        "Pangong Lake",
        "Nubra Valley",
        "Magnetic Hill",
      ],

      hiddenGems: [
        {
          title: "Abandoned Mountain Road",
          location: "Near Alchi Village",
          description:
            "A hidden mountain route with cinematic roadtrip scenery and almost no tourists.",
        },

        {
          title: "Secret Monastery View",
          location: "Upper Leh Hills",
          description:
            "A peaceful hidden viewpoint overlooking old monasteries and valleys.",
        },

        {
          title: "Hidden Lake Spot",
          location: "Remote Pangong Route",
          description:
            "A quiet lake viewpoint mostly visited by photographers and bikers.",
        },
      ],
    },
    kashmir: {
  title: "Kashmir",
  location: "Jammu & Kashmir",
  image:
    "https://images.unsplash.com/photo-1595815771614-ade9d652a65d",

  description:
    "Kashmir offers hidden valleys, peaceful alpine lakes, wooden houseboats, snowy mountains, and breathtaking cinematic landscapes.",

  budget: "₹20k - ₹40k",
  rating: "5.0",
  bestTime: "April - Oct",

  food: [
    "Mughal Darbar",
    "Cafe Liberty",
    "Stream Restaurant",
  ],

  stay: [
    "Houseboat Stay",
    "The Khyber",
    "Valley Resort",
  ],

  attractions: [
    "Dal Lake",
    "Gulmarg",
    "Pahalgam",
  ],

  hiddenGems: [
    {
      title: "Hidden Valley Route",
      location: "Near Pahalgam",
      description:
        "A peaceful hidden valley route surrounded by forests and snowy mountains.",
    },

    {
      title: "Secret Lake View",
      location: "Upper Gulmarg",
      description:
        "A quiet hidden alpine lake viewpoint visited mostly by photographers.",
    },

    {
      title: "Local Kashmiri Cafe",
      location: "Old Srinagar",
      description:
        "A hidden traditional cafe known for authentic Kashmiri tea and mountain atmosphere.",
    },
  ],
},

alleppey: {
  title: "Alleppey",
  location: "Kerala",
  image:
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",

  description:
    "Alleppey is famous for peaceful backwaters, hidden canals, floating cafes, and cinematic Kerala sunsets.",

  budget: "₹12k - ₹22k",
  rating: "4.8",
  bestTime: "Sept - March",

  food: [
    "Thaff Restaurant",
    "Cafe Catamaran",
    "Halais Restaurant",
  ],

  stay: [
    "Backwater Resort",
    "Houseboat Stay",
    "Palm Grove Lake Resort",
  ],

  attractions: [
    "Alleppey Beach",
    "Backwaters",
    "Kumarakom",
  ],

  hiddenGems: [
    {
      title: "Secret Canal Route",
      location: "Near Kuttanad",
      description:
        "A hidden backwater route mostly used by local fishermen and boat riders.",
    },

    {
      title: "Floating Sunset Cafe",
      location: "Lake Side",
      description:
        "A peaceful floating cafe with cinematic sunset and Kerala backwater views.",
    },

    {
      title: "Hidden Coconut Trail",
      location: "Village Backwaters",
      description:
        "A calm village pathway surrounded by coconut trees and canals.",
    },
  ],
},

pondicherry: {
  title: "Pondicherry",
  location: "Tamil Nadu",
  image:
    "https://images.unsplash.com/photo-1519046904884-53103b34b206",

  description:
    "Pondicherry is filled with French-style streets, peaceful cafes, colorful buildings, and slow coastal vibes.",

  budget: "₹8k - ₹18k",
  rating: "4.7",
  bestTime: "Oct - March",

  food: [
    "Cafe Des Arts",
    "Coromandel Cafe",
    "Bread & Chocolate",
  ],

  stay: [
    "Villa Shanti",
    "La Villa",
    "Nomad House",
  ],

  attractions: [
    "Rock Beach",
    "White Town",
    "Auroville",
  ],

  hiddenGems: [
    {
      title: "Hidden French Street",
      location: "White Town",
      description:
        "A peaceful colorful street filled with French architecture and local cafes.",
    },

    {
      title: "Secret Sunrise Beach",
      location: "Near Serenity Beach",
      description:
        "A calm beach area mostly visited by locals during sunrise.",
    },

    {
      title: "Artistic Hidden Cafe",
      location: "Old Town",
      description:
        "A hidden cafe famous among artists and slow travelers.",
    },
  ],
},

gokarna: {
  title: "Gokarna",
  location: "Karnataka",
  image:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

  description:
    "Gokarna offers hidden beaches, peaceful cliffs, tropical cafes, and calm coastal sunsets.",

  budget: "₹10k - ₹18k",
  rating: "4.7",
  bestTime: "Nov - Feb",

  food: [
    "Namaste Cafe",
    "Mantra Cafe",
    "Sunset Cafe",
  ],

  stay: [
    "Beach Resort",
    "HostelExp",
    "Ocean Stay",
  ],

  attractions: [
    "Om Beach",
    "Kudle Beach",
    "Paradise Beach",
  ],

  hiddenGems: [
    {
      title: "Secret Cliff Point",
      location: "Near Paradise Beach",
      description:
        "A hidden cliffside viewpoint with peaceful Arabian Sea sunsets.",
    },

    {
      title: "Hidden Beach Trail",
      location: "Forest Route",
      description:
        "A tropical walking route connecting secret beaches and cafes.",
    },

    {
      title: "Local Beach Cafe",
      location: "Kudle Beach",
      description:
        "A peaceful beach cafe loved by backpackers and long-stay travelers.",
    },
  ],
},

    manali: {
      title: "Manali",
      location: "Himachal Pradesh",
      image:
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",

      description:
        "Manali is filled with snowy roads, hidden villages, riverside cafes, pine forests, and cinematic Himalayan views.",

      budget: "₹12k - ₹25k",
      rating: "4.9",
      bestTime: "Oct - Feb",

      food: [
        "Cafe 1947",
        "Drifters Inn",
        "Johnson Cafe",
      ],

      stay: [
        "Woodrock Hotel",
        "Backpacker Hostel",
        "The Himalayan",
      ],

      attractions: [
        "Solang Valley",
        "Old Manali",
        "Rohtang Pass",
      ],

      hiddenGems: [
        {
          title: "Sethan Village",
          location: "15km from Manali",
          description:
            "A peaceful hidden snow village famous among long-stay travelers.",
        },

        {
          title: "Jana Waterfall",
          location: "Naggar Route",
          description:
            "A hidden waterfall surrounded by forests and mountain cafes.",
        },

        {
          title: "Forest Sunset Road",
          location: "Upper Old Manali",
          description:
            "A quiet pine forest road perfect for evening walks and photography.",
        },
      ],
    },
  };

  const place = places[id];

  if (!place) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f4ee] text-4xl font-semibold">

        Place Not Found

      </div>
    );
  }

  return (
    <div className="bg-[#f7f4ee] text-[#1f2937]">

      {/* HERO */}
      <section className="relative h-screen overflow-hidden">

        <img
          src={place.image}
          alt={place.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full items-center px-6">

          <div className="mx-auto max-w-7xl text-white">

            <p className="text-sm uppercase tracking-[6px] text-white/70">

              Hidden Destination

            </p>

            <h1 className="mt-5 text-6xl font-semibold leading-tight md:text-8xl">

              {place.title}

            </h1>

            <p className="mt-5 text-xl text-white/80">

              📍 {place.location}

            </p>

            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/80">

              {place.description}

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                ⭐ {place.rating}

              </div>

              <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                💰 {place.budget}

              </div>

              <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                🕒 {place.bestTime}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        {/* INFO GRID */}
        <div className="grid gap-10 lg:grid-cols-3">

          {/* FOOD */}
          <div className="rounded-[35px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

            <h2 className="text-3xl font-semibold">

              Hidden Cafes

            </h2>

            <div className="mt-8 space-y-4">

              {place.food.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#f7f4ee] p-5"
                >

                  ☕ {item}

                </div>
              ))}

            </div>

          </div>

          {/* STAY */}
          <div className="rounded-[35px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

            <h2 className="text-3xl font-semibold">

              Stay Options

            </h2>

            <div className="mt-8 space-y-4">

              {place.stay.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#f7f4ee] p-5"
                >

                  🏨 {item}

                </div>
              ))}

            </div>

          </div>

          {/* ATTRACTIONS */}
          <div className="rounded-[35px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

            <h2 className="text-3xl font-semibold">

              Nearby Places

            </h2>

            <div className="mt-8 space-y-4">

              {place.attractions.map(
                (item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-[#f7f4ee] p-5"
                  >

                    🌄 {item}

                  </div>
                )
              )}

            </div>

          </div>

        </div>

        {/* HIDDEN GEMS */}
        <div className="mt-24">

          <div className="mb-12">

            <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">

              Local Discoveries

            </p>

            <h2 className="mt-3 text-5xl font-semibold tracking-tight">

              Hidden Gems Around {place.title}

            </h2>

          </div>

          <div className="grid gap-8 lg:grid-cols-3">

            {place.hiddenGems.map(
              (gem, index) => (
                <div
                  key={index}
                  className="rounded-[35px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
                >

                  <div className="inline-block rounded-full bg-[#f7f4ee] px-4 py-2 text-sm text-[#44403c]">

                    Hidden Spot

                  </div>

                  <h3 className="mt-5 text-3xl font-semibold">

                    {gem.title}

                  </h3>

                  <p className="mt-4 text-sm text-[#7c7b75]">

                    📍 {gem.location}

                  </p>

                  <p className="mt-5 leading-relaxed text-[#6b7280]">

                    {gem.description}

                  </p>

                </div>
              )
            )}

          </div>

        </div>

      </section>

    </div>
  );
}

export default PlaceDetails;
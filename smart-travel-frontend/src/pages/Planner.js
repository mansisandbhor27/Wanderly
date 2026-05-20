import React, {
  useEffect,
  useState
} from "react";
import Navbar from "../components/Navbar";
import { useNavigate }
from "react-router-dom";
import axios from "axios";

function Planner() {
  const navigate = useNavigate();

const startBudgetTracking = () => {

  localStorage.setItem(

    "plannedTrip",

    JSON.stringify({

      name: trip.destination,
image: trip.image,
      budget: trip.budget,

      stayBudget:
        trip.stayBudget,

      foodBudget:
        trip.foodBudget,

      transportBudget:
        trip.transportBudget,

      activityBudget:
        trip.activityBudget,

    })

  );

  navigate("/budget");

};
  const [destination, setDestination] =
    useState("");

  const [days, setDays] = useState("");

  const [budget, setBudget] =
    useState("");

  const [mood, setMood] =
    useState("");

  const [trip, setTrip] = useState(null);
   useEffect(() => {

  const savedPlannerTrip =
    JSON.parse(
      localStorage.getItem(
        "plannerTrip"
      )
    );

  if (savedPlannerTrip) {

    setTrip(savedPlannerTrip);

  }

}, []);
  const tripData = {
  kashmir: {
    
    itinerary: [
      {
        day: "Day 1",
        title: "Lakes & Local Culture",
        activities: [
          "Shikara ride at Dal Lake",
          "Explore Srinagar local market",
          "Sunset at Nishat Garden",
        ],
      },

      {
        day: "Day 2",
        title: "Hidden Kashmir",
        activities: [
          "Visit hidden valleys",
          "Mountain cafe exploration",
          "Photography in Gulmarg",
        ],
      },

      {
        day: "Day 3",
        title: "Snow & Adventure",
        activities: [
          "Cable car experience",
          "Snow activities",
          "Local Kashmiri food tour",
        ],
      },
    ],
  },
  

  manali: {
    itinerary: [
      {
        day: "Day 1",
        title: "Mountain Arrival",
        activities: [
          "Cafe hopping in Old Manali",
          "Explore Mall Road",
          "Riverside sunset",
        ],
      },

      {
        day: "Day 2",
        title: "Adventure Day",
        activities: [
          "Solang Valley trip",
          "ATV & paragliding",
          "Hidden mountain trails",
        ],
      },

      {
        day: "Day 3",
        title: "Nature Escape",
        activities: [
          "Waterfall exploration",
          "Forest cafes",
          "Bonfire night",
        ],
      },
    ],
  },
  goa: {
  itinerary: [
    {
      day: "Day 1",
      title: "Beach Arrival",
      activities: [
        "Baga Beach visit",
        "Beach cafe hopping",
        "Night party experience",
      ],
    },

    {
      day: "Day 2",
      title: "Hidden Goa",
      activities: [
        "Hidden beaches",
        "Portuguese streets",
        "Sunset viewpoints",
      ],
    },

    {
      day: "Day 3",
      title: "Relaxation",
      activities: [
        "Beachside brunch",
        "Water sports",
        "Peaceful sunset",
      ],
    },
  ],
},

pondicherry: {
  itinerary: [
    {
      day: "Day 1",
      title: "French Streets",
      activities: [
        "White Town exploration",
        "French cafes",
        "Beach promenade walk",
      ],
    },

    {
      day: "Day 2",
      title: "Hidden Pondicherry",
      activities: [
        "Secret cafes",
        "Auroville exploration",
        "Sunset photography",
      ],
    },

    {
      day: "Day 3",
      title: "Relaxation",
      activities: [
        "Beach cycling",
        "Cafe brunch",
        "Peaceful evening",
      ],
    },
  ],
},

alleppey: {
  itinerary: [
    {
      day: "Day 1",
      title: "Backwater Escape",
      activities: [
        "Houseboat experience",
        "Village boating",
        "Kerala food tasting",
      ],
    },

    {
      day: "Day 2",
      title: "Hidden Alleppey",
      activities: [
        "Hidden canals",
        "Local culture exploration",
        "Sunset boat ride",
      ],
    },

    {
      day: "Day 3",
      title: "Nature & Relaxation",
      activities: [
        "Morning kayaking",
        "Coconut village visit",
        "Relaxing backwater views",
      ],
    },
  ],
},

lehladakh: {
  itinerary: [
    {
      day: "Day 1",
      title: "Mountain Arrival",
      activities: [
        "Leh market exploration",
        "Local cafes",
        "Mountain sunset",
      ],
    },

    {
      day: "Day 2",
      title: "Adventure Day",
      activities: [
        "Pangong Lake trip",
        "Bike ride experience",
        "Photography spots",
      ],
    },

    {
      day: "Day 3",
      title: "Hidden Ladakh",
      activities: [
        "Monastery exploration",
        "Hidden valleys",
        "Camping night",
      ],
    },
  ],
},

malshejghat: {
  itinerary: [
    {
      day: "Day 1",
      title: "Foggy Mountains",
      activities: [
        "Waterfall exploration",
        "Mountain viewpoints",
        "Rain drive experience",
      ],
    },

    {
      day: "Day 2",
      title: "Hidden Nature",
      activities: [
        "Hidden trekking routes",
        "Forest photography",
        "Local food stalls",
      ],
    },

    {
      day: "Day 3",
      title: "Relaxing Escape",
      activities: [
        "Nature walk",
        "Cloud viewpoints",
        "Sunset relaxation",
      ],
    },
  ],
},

  gokarna: {
    itinerary: [
      {
        day: "Day 1",
        title: "Beach Exploration",
        activities: [
          "Visit Om Beach",
          "Sunset cafe hopping",
          "Beachside dinner",
        ],
      },

      {
        day: "Day 2",
        title: "Hidden Beaches",
        activities: [
          "Secret beach trek",
          "Cliff viewpoints",
          "Photography spots",
        ],
      },

      {
        day: "Day 3",
        title: "Relax & Chill",
        activities: [
          "Morning yoga",
          "Cafe brunch",
          "Peaceful beach sunset",
        ],
      },
    ],
  },
};
const stayRecommendations = {
  kashmir: {
    Luxury: [
      "The Khyber Himalayan Resort",
      "Luxury houseboat at Dal Lake",
      "Mountain view premium suites",
    ],
    

    Budget: [
      "Backpacker hostels in Srinagar",
      "Budget mountain guest houses",
      "Affordable lake-view stays",
    ],

    Adventure: [
      "Mountain camping stays",
      "Adventure hostels",
      "Trek base camps",
    ],

    Relaxation: [
      "Peaceful nature resorts",
      "Lake-facing cottages",
      "Private scenic cabins",
    ],
"Road Trip": [
  "Scenic roadside motels",
  "Mountain highway stays",
  "Adventure roadtrip camps",
],
    "Hidden Gems": [
      "Hidden valley cottages",
      "Secret mountain homestays",
      "Local Kashmiri wooden stays",
    ],
  },

  manali: {
    Luxury: [
      "Luxury riverside resorts",
      "Premium mountain villas",
      "Glass view cottages",
    ],
  

    Budget: [
      "Old Manali hostels",
      "Affordable backpacker stays",
      "Budget mountain hotels",
    ],

    Adventure: [
      "Adventure camps",
      "Forest cabins",
      "Trek stays",
    ],

    Relaxation: [
      "Nature cottages",
      "Peaceful forest resorts",
      "Riverfront stays",
    ],
    "Road Trip": [
  "Scenic roadside motels",
  "Mountain highway stays",
  "Adventure roadtrip camps",
],
    "Hidden Gems": [
      "Hidden cafes with stays",
      "Wooden Himalayan cabins",
      "Offbeat mountain homestays",
    ],
  },
goa: {
  Luxury: [
    "Luxury beach resorts",
    "Private villas",
    "Sea-facing suites",
  ],

  Budget: [
    "Backpacker hostels",
    "Budget beach stays",
    "Affordable cafes stay",
  ],

  Relaxation: [
    "Beach yoga resorts",
    "Peaceful cottages",
    "Nature stays",
  ],

  Adventure: [
    "Water sports camps",
    "Beach adventure hostels",
    "Surf stays",
  ],

  "Road Trip": [
    "Roadside beach motels",
    "Adventure camps",
    "Scenic stays",
  ],

  "Hidden Gems": [
    "Secret beach cottages",
    "Hidden Portuguese homes",
    "Offbeat beach stays",
  ],
},

pondicherry: {
  Luxury: [
    "French luxury villas",
    "Premium beach resorts",
    "Sea-facing boutique hotels",
  ],

  Budget: [
    "Budget French hostels",
    "Affordable beach stays",
    "Cafe homestays",
  ],

  Relaxation: [
    "Yoga retreats",
    "Peaceful French cottages",
    "Nature stays",
  ],

  Adventure: [
    "Cycling stays",
    "Beach camps",
    "Adventure hostels",
  ],

  "Road Trip": [
    "French roadside stays",
    "Scenic beach motels",
    "Adventure camps",
  ],

  "Hidden Gems": [
    "Secret French homes",
    "Hidden cafes with stays",
    "Artistic boutique stays",
  ],
},

alleppey: {
  Luxury: [
    "Luxury houseboats",
    "Premium backwater resorts",
    "Private lake villas",
  ],

  Budget: [
    "Budget houseboats",
    "Affordable lake stays",
    "Backpacker hostels",
  ],

  Relaxation: [
    "Backwater yoga resorts",
    "Nature cottages",
    "Peaceful homestays",
  ],

  Adventure: [
    "Kayaking camps",
    "Adventure boating stays",
    "Nature camps",
  ],

  "Road Trip": [
    "Scenic roadside stays",
    "Lake motels",
    "Adventure resorts",
  ],

  "Hidden Gems": [
    "Hidden backwater homes",
    "Village homestays",
    "Secret lake cottages",
  ],
},

lehladakh: {
  Luxury: [
    "Luxury mountain resorts",
    "Premium Himalayan villas",
    "Glass mountain stays",
  ],

  Budget: [
    "Backpacker mountain hostels",
    "Budget Leh hotels",
    "Affordable camps",
  ],

  Relaxation: [
    "Peaceful monastery stays",
    "Nature resorts",
    "Mountain cottages",
  ],

  Adventure: [
    "Bike trip camps",
    "Adventure hostels",
    "Trekking stays",
  ],

  "Road Trip": [
    "Highway mountain camps",
    "Scenic bike stays",
    "Adventure motels",
  ],

  "Hidden Gems": [
    "Hidden monastery stays",
    "Secret mountain camps",
    "Local Ladakhi homes",
  ],
},

malshejghat: {
  Luxury: [
    "Luxury mountain resorts",
    "Fog-view villas",
    "Nature premium stays",
  ],

  Budget: [
    "Budget mountain lodges",
    "Affordable homestays",
    "Nature hostels",
  ],

  Relaxation: [
    "Rainforest cottages",
    "Foggy nature resorts",
    "Peaceful mountain stays",
  ],

  Adventure: [
    "Trekking camps",
    "Adventure resorts",
    "Mountain stays",
  ],

  "Road Trip": [
    "Highway scenic motels",
    "Rain drive camps",
    "Mountain lodges",
  ],

  "Hidden Gems": [
    "Hidden forest cottages",
    "Secret waterfalls stays",
    "Nature homestays",
  ],
},
  gokarna: {
    Luxury: [
      "Luxury beach resorts",
      "Private sea-view villas",
      "Premium cliffside stays",
    ],

    Budget: [
      "Budget beach hostels",
      "Affordable sea-view rooms",
      "Backpacker beach huts",
    ],

    Adventure: [
      "Beach camping",
      "Surf stays",
      "Adventure hostels",
    ],

    Relaxation: [
      "Yoga retreats",
      "Peaceful beach cottages",
      "Sunset homestays",
    ],
"Road Trip": [
  "Scenic roadside motels",
  "Mountain highway stays",
  "Adventure roadtrip camps",
],
    "Hidden Gems": [
      "Secret beach huts",
      "Hidden cliff cottages",
      "Local coastal homestays",
    ],
  },
};
const weatherData = {
  kashmir: {
    temperature: "12°C - 20°C",
    bestTime: "April - October",
    climate: "Snowy & Cold",
  },

  manali: {
    temperature: "10°C - 18°C",
    bestTime: "October - June",
    climate: "Cool Mountain Weather",
  },
goa: {
  temperature: "24°C - 33°C",
  bestTime: "November - February",
  climate: "Warm Tropical Climate",
},

pondicherry: {
  temperature: "25°C - 32°C",
  bestTime: "October - March",
  climate: "Coastal Humid Climate",
},

alleppey: {
  temperature: "23°C - 31°C",
  bestTime: "November - February",
  climate: "Backwater Tropical Climate",
},

  gokarna: {
    temperature: "24°C - 32°C",
    bestTime: "November - February",
    climate: "Warm Beach Climate",
  },

  lehladakh: {
    temperature: "-2°C - 15°C",
    bestTime: "May - September",
    climate: "Cold Desert Climate",
  },

  malshejghat: {
    temperature: "18°C - 26°C",
    bestTime: "June - September",
    climate: "Foggy & Rainy",
  },
};
  const generateTrip = () => {
  if (
    !destination ||
    !days ||
    !budget ||
    !mood
  ) {
    return;
  }

  const formattedDestination =
  destination
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  const selectedTrip =
    tripData[formattedDestination];

  if (!selectedTrip) {
    alert(
      "Trip data not available for this destination yet 😭"
    );
    return;
  }
  const selectedStays =
  stayRecommendations[
    formattedDestination
  ]?.[mood] || [];
  
  const selectedWeather =
  weatherData[
    formattedDestination
  ]; 
  const generatedItinerary = [
  ...selectedTrip.itinerary,
];

const extraActivities = [
  {
    title: "Relax & Cafe Exploration",
    activities: [
      "Visit hidden cafes",
      "Relax at scenic viewpoints",
      "Explore local markets",
    ],
  },

  {
    title: "Adventure & Photography",
    activities: [
      "Hidden photography spots",
      "Nature exploration",
      "Local food tasting",
    ],
  },

  {
    title: "Culture & Sunset",
    activities: [
      "Explore local culture",
      "Watch cinematic sunset",
      "Night street food tour",
    ],
  },
];

while (
  generatedItinerary.length <
  Number(days)
) {
  const randomActivity =
    extraActivities[
      generatedItinerary.length %
        extraActivities.length
    ];

  generatedItinerary.push({
    day: `Day ${
      generatedItinerary.length + 1
    }`,
    title: randomActivity.title,
    activities:
      randomActivity.activities,
  });
}
const destinationImages = {

  goa:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",

  kashmir:
    "https://images.unsplash.com/photo-1598091383021-15ddea10925d",

  manali:
    "https://d3gz7d9rg09miz.cloudfront.net/travel/1762306582668-346470908.jpg",

  gokarna:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

  pondicherry:
    "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea",

  alleppey:
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",

  lehladakh:
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",

  malshejghat:
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",

};
const numericBudget = parseInt(
  budget.replace(/\D/g, "")
);

const stayBudget = Math.floor(
  numericBudget * 0.4
);

const foodBudget = Math.floor(
  numericBudget * 0.25
);

const transportBudget = Math.floor(
  numericBudget * 0.2
);

const activityBudget = Math.floor(
  numericBudget * 0.15
);

setTrip({

  destination,

 image:
  destinationImages[
    formattedDestination
  ],

  budget,

  days,

  mood,

  stayBudget,

  foodBudget,

  transportBudget,

  activityBudget,
stays: selectedStays,

weather: selectedWeather,

itinerary:
  generatedItinerary.slice(
    0,
    Number(days)
  ),
});
localStorage.setItem(

  "plannerTrip",

  JSON.stringify({

    stayBudget,
    foodBudget,
    transportBudget,
    activityBudget,

    destination,
    days,
    budget,
    mood,

    stays: selectedStays,

    weather:
      selectedWeather,

    itinerary:
      generatedItinerary.slice(
        0,
        Number(days)
      ),

  })

);
};
  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1f2937]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-40 pb-24">

        <div className="absolute inset-0 bg-gradient-to-b from-[#d6ccc2] to-[#f7f4ee]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          {/* TOP */}
          <div className="text-center">

            <p className="text-sm uppercase tracking-[6px] text-[#7c7b75]">

              AI Travel Planner

            </p>

            <h1 className="mt-5 text-5xl font-semibold leading-tight md:text-7xl">

              Plan Your
              <br />
              Perfect Journey

            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#6b7280]">

              Generate beautiful travel plans,
              hidden experiences, and cinematic
              adventures tailored to your vibe.

            </p>

          </div>

          {/* FORM */}
          <div className="mt-16 rounded-[40px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

              {/* DESTINATION */}
              <div>

                <label className="mb-3 block text-sm font-medium text-[#44403c]">

                  Destination

                </label>

                <input
                  type="text"
                  placeholder="Kashmir, Manali..."
                  value={destination}
                  onChange={(e) =>
                    setDestination(
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-[#e7e5e4] px-5 py-4 outline-none focus:border-[#2c3930]"
                />

              </div>

              {/* DAYS */}
              <div>

                <label className="mb-3 block text-sm font-medium text-[#44403c]">

                  Trip Days

                </label>

                <input
                  type="number"
                  placeholder="3"
                  value={days}
                  onChange={(e) =>
                    setDays(e.target.value)
                  }
                  className="w-full rounded-2xl border border-[#e7e5e4] px-5 py-4 outline-none focus:border-[#2c3930]"
                />

              </div>

              {/* BUDGET */}
              <div>

                <label className="mb-3 block text-sm font-medium text-[#44403c]">

                  Budget

                </label>

                <input
                  type="text"
                  placeholder="₹15000"
                  value={budget}
                  onChange={(e) =>
                    setBudget(
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-[#e7e5e4] px-5 py-4 outline-none focus:border-[#2c3930]"
                />

              </div>

              {/* MOOD */}
              <div>

                <label className="mb-3 block text-sm font-medium text-[#44403c]">

                  Travel Mood

                </label>

                <select
                  value={mood}
                  onChange={(e) =>
                    setMood(e.target.value)
                  }
                  className="w-full rounded-2xl border border-[#e7e5e4] px-5 py-4 outline-none focus:border-[#2c3930]"
                >

                  <option value="">
                    Select Mood
                  </option>

                  <option>
                    Adventure
                  </option>

                  <option>
                    Relaxation
                  </option>

                  <option>
                    Luxury
                  </option>

                  <option>
                    Road Trip
                  </option>

                  <option>
                    Hidden Gems
                  </option>

                </select>

              </div>

            </div>

            {/* BUTTON */}
            <div className="mt-8 text-center">

              <button
                onClick={generateTrip}
                className="rounded-full bg-[#2c3930] px-10 py-5 text-lg font-medium text-white transition-all hover:scale-[1.03]"
              >

                Generate AI Trip

              </button>
       <button

  onClick={async () => {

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

        "http://localhost:5000/api/trips/save",

        {

          destination,

          budget:
            parseInt(
              budget.replace(/\D/g, "")
            ),

          travelers: 1,

          startDate:
            new Date()
            .toLocaleDateString(),

          endDate:
            new Date()
            .toLocaleDateString(),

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
        "Trip Saved 😎🔥"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Save Trip 😭"
      );

    }

  }}

  className="mt-5 rounded-full bg-pink-500 px-8 py-4 font-medium text-white transition-all hover:scale-[1.03]"

>

  ❤️ Save Trip

</button>

            </div>

          </div>

          {/* RESULTS */}
          {trip && (
            <div className="mt-20">

              {/* SUMMARY */}
              <img

  src={trip.image}

  alt={trip.destination}

  className="
    mb-10
    h-[420px]
    w-full
    rounded-[40px]
    object-cover
    shadow-[0_20px_70px_rgba(0,0,0,0.18)]
  "

/>
              <div className="rounded-[40px] bg-[#2c3930] p-10 text-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">

                <p className="text-sm uppercase tracking-[5px] text-white/60">

                  Your Personalized Journey

                </p>

                <h2 className="mt-5 text-5xl font-semibold">

                  {trip.destination}

                </h2>

                <div className="mt-8 flex flex-wrap gap-4">

                  <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                    📍 {trip.destination}

                  </div>

                  <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                    🕒 {trip.days} Days

                  </div>

                  <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                    💰 {trip.budget}

                  </div>

                  <div className="rounded-full bg-white/10 px-6 py-3 backdrop-blur-xl">

                    ✨ {trip.mood}

                  </div>

                </div>
<button
 onClick={startBudgetTracking}

  className="
    mt-8
    rounded-full
    bg-white
    px-8
    py-4
    text-lg
    font-semibold
    text-black
    shadow-xl
    transition-all
    duration-300
    hover:scale-105
  "
>

  💰 Start Budget Tracking

</button>
              </div>
                 
                 {/* BUDGET BREAKDOWN */}
<div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Stay

    </p>

    <h3 className="mt-4 text-4xl font-semibold">

      ₹{trip.stayBudget}

    </h3>

  </div>

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Food

    </p>

    <h3 className="mt-4 text-4xl font-semibold">

      ₹{trip.foodBudget}

    </h3>

  </div>

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Transport

    </p>

    <h3 className="mt-4 text-4xl font-semibold">

      ₹{trip.transportBudget}

    </h3>

  </div>

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Activities

    </p>

    <h3 className="mt-4 text-4xl font-semibold">

      ₹{trip.activityBudget}

    </h3>

  </div>

</div>
{/* WEATHER INFO */}
<div className="mt-14 grid gap-6 md:grid-cols-3">

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Temperature

    </p>

    <h3 className="mt-4 text-4xl font-semibold">

      🌡 {trip.weather?.temperature}

    </h3>

  </div>

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Best Time

    </p>

    <h3 className="mt-4 text-3xl font-semibold">

      📅 {trip.weather?.bestTime}

    </h3>

  </div>

  <div className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

    <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

      Climate

    </p>

    <h3 className="mt-4 text-3xl font-semibold">

      ☁ {trip.weather?.climate}

    </h3>

  </div>

</div>


{/* STAY RECOMMENDATIONS */}
<div className="mt-14">

  <div className="mb-8">

    <p className="text-sm uppercase tracking-[5px] text-[#7c7b75]">

      Recommended Stays

    </p>

    <h2 className="mt-3 text-4xl font-semibold">

      Perfect Places To Stay

    </h2>

  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    {trip.stays.map((stay, index) => (
      <div
        key={index}
        className="rounded-[30px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
      >

        <div className="text-5xl">

          🏨

        </div>

        <h3 className="mt-6 text-2xl font-semibold">

          {stay}

        </h3>

      </div>
    ))}

  </div>

</div>
            
              {/* ITINERARY */}
              <div className="mt-14 grid gap-8 lg:grid-cols-3">

                {trip.itinerary.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="rounded-[35px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
                    >

                      <p className="text-sm uppercase tracking-[4px] text-[#7c7b75]">

                        {item.day}

                      </p>

                      <h3 className="mt-4 text-3xl font-semibold">

                        {item.title}

                      </h3>

                      <div className="mt-8 space-y-4">

                        {item.activities.map(
                          (
                            activity,
                            activityIndex
                          ) => (
                            <div
                              key={
                                activityIndex
                              }
                              className="rounded-2xl bg-[#f7f4ee] p-5 text-[#44403c]"
                            >

                              ✨ {activity}

                            </div>
                          )
                        )}

                      </div>

                    </div>
                  )
                )}

              </div>

            </div>
          )}

        </div>

      </section>

    </div>
  );
}

export default Planner;
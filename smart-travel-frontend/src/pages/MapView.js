import { useState, useRef } from "react";
import Map, {
  Marker,
  NavigationControl,
} from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect } from "react";
import {
  Source,
  Layer,
} from "react-map-gl/maplibre";
import bbox from "@turf/bbox";
import {
  Coffee,
  Mountain,
  Waves,
  Building2,
  Trees,
} from "lucide-react";
const ORS_API_KEY =
"eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjQ4ZGRhNDlhYzkyNzQ3ZmE5YTZkNGZjMTY4NDA4MWQ5IiwiaCI6Im11cm11cjY0In0=";

const user =
JSON.parse(
  localStorage.getItem("user")
);

const initial =
  user?.name?.charAt(0)
    ?.toUpperCase() || "U";
function MapView(){

  const [search, setSearch] = useState("Goa");
  const [viewState, setViewState] =
  useState({

    longitude: 78.9629,

    latitude: 22.5937,

    zoom: 4.5,

  });
 const [destination, setDestination] =
  useState({

    lng: 74.1240,

    lat: 15.2993,

  });


const [routeGeoJSON, setRouteGeoJSON] =
  useState(null);
  
    const [selectedCategory, setSelectedCategory] =
  useState("All");
  const [loading, setLoading] =
  useState(false);
  const [tripInfo, setTripInfo] =
  useState({

    distance: 0,

    duration: 0,

  });
  const [suggestions, setSuggestions] =
  useState([]);
   const [userLocation] =
  useState({
    lng: 73.8567,
    lat: 18.5204,
});
const placesRef = useRef(null);
const temp = 31;
  useEffect(() => {

  if (destination) {

  }

}, [destination]);
  const trendingPlaces = [

    {
      name: "Goa",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    },

    {
      name: "Kashmir",
      image:
        "https://images.unsplash.com/photo-1598091383021-15ddea10925d",
    },

    {
      name: "Jaipur",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245",
    },

    {
      name: "Rishikesh",
      image:
        "https://www.shutterstock.com/image-photo/rishikesh-spiritual-city-on-ganges-600nw-2651154133.jpg",
    },

  ];
const allPlaces = [

  "Goa",
  "Kashmir",
  "Jaipur",
  "Rishikesh",
  "Manali",
  "Kerala",
  "Mumbai",
  "Delhi",
  "Ooty",
  "Gokarna",

];
  const hiddenPlaces = {

  Goa: [

    {
      name: "Purple Martini 🍹",
      type: "Cafe",
      rating: "4.6",

      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",

     lat: 15.5937,
lng: 73.7447,
      location:
        "Purple Martini Goa",
    },

    {
      name: "Dudhsagar Falls 🌊",
      type: "Waterfall",
      rating: "4.8",

      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

   lat: 15.3144,
lng: 74.3144,
      location:
        "Dudhsagar Falls Goa",
    },

    {
      name: "Thalassa Cafe ☕",
      type: "Seaside Cafe",
      rating: "4.5",

      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de",

      lat: 15.6412,
lng: 73.7581,
      location:
        "Thalassa Goa",
    },
    {
  name: "Chapora Sunset",
  type: "Sunset",

  rating: "4.8",

  image:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

  lat: 15.6115,
  lng: 73.7342,

  location:
    "Chapora Fort Goa",
},
{
  name: "W Goa Resort",
  type: "Luxury",

  rating: "4.9",

  image:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945",

  lat: 15.6031,
  lng: 73.7350,

  location:
    "W Goa Vagator",
},
{
  name: "Scuba Diving",
  type: "Adventure",

  rating: "4.7",

  image:
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5",

  lat: 15.5420,
  lng: 73.7550,

  location:
    "Grand Island Goa",
},

  ],
  Kashmir: [

  {
    name: "Dal Lake 🚣",
    type: "Lake",
    rating: "4.9",

    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d",

    lat: 34.0837,
    lng: 74.7973,

    location:
      "Dal Lake Kashmir",
  },

  {
    name: "Gulmarg Peaks 🏔",
    type: "Mountain",
    rating: "4.8",

    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/3e/46/2a/received-2144678579094115.jpg?w=900&h=500&s=1",

    lat: 34.0484,
    lng: 74.3805,

    location:
      "Gulmarg Kashmir",
  },
{
  name: "Betaab Valley",
  type: "Forest",

  rating: "4.9",

  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfW50Q4hFItYF3FNnkv-EWCPgu5zg7TKQbhQ&s",

  lat: 34.0695,
  lng: 75.3267,

  location:
    "Betaab Valley Kashmir",
},
{
  name: "Snow Cafe",
  type: "Cafe",

  rating: "4.7",

  image:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",

  lat: 34.0831,
  lng: 74.7970,

  location:
    "Snow Cafe Srinagar",
},
{
  name: "Sonamarg",
  type: "Mountain",

  rating: "4.9",

  image:
    "https://www.tourmyindia.com/states/jammu-kashmir/image/thajiwas-glacier-sonmarg2.jpg",

  lat: 34.3039,
  lng: 75.2931,

  location:
    "Sonamarg Kashmir",
},
],

Jaipur: [

  {
    name: "Hawa Mahal 🕌",
    type: "Palace",
    rating: "4.7",

    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245",

    lat: 26.9239,
    lng: 75.8267,

    location:
      "Hawa Mahal Jaipur",
  },

  {
    name: "Amber Fort 🏰",
    type: "Fort",
    rating: "4.8",

    image:
      "https://www.rajasthanplaces.com/wp-content/uploads/2024/07/Amer-Fort-Jaipur.webp",

    lat: 26.9855,
    lng: 75.8513,

    location:
      "Amber Fort Jaipur",
  },
  {
  name: "Nahargarh Sunset",
  type: "Sunset",

  rating: "4.8",

  image:
    "https://www.cityofjaipur.com/media/3656/sunset5.jpg",

  lat: 26.9373,
  lng: 75.8150,

  location:
    "Nahargarh Fort Jaipur",
},
{
  name: "Royal Cafe",
  type: "Cafe",

  rating: "4.6",

  image:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",

  lat: 26.9124,
  lng: 75.7873,

  location:
    "Royal Cafe Jaipur",
},
{
  name: "Jal Mahal",
  type: "Palace",

  rating: "4.8",

  image:
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/c4/72/f6/jal-mahal-jaipur-tour.jpg?w=900&h=500&s=1",

  lat: 26.9536,
  lng: 75.8468,

  location:
    "Jal Mahal Jaipur",
},

],

Rishikesh: [

  {
    name: "Laxman Jhula 🌉",
    type: "Bridge",
    rating: "4.7",

    image:
      "https://hideawaycampresort.com/blog/wp-content/uploads/2025/02/laxman-jhula-rishikesh-1.jpg",

    lat: 30.1310,
    lng: 78.3258,

    location:
      "Laxman Jhula Rishikesh",
  },

  {
    name: "River Rafting 🚣",
    type: "Adventure",
    rating: "4.9",

    image:
      "https://assets.cntraveller.in/photos/60ba1145d9ef13305af41cf4/4:3/w_1024,h_768,c_limit/River-rafting-rishikesh-1366x768.jpg",

    lat: 30.0869,
    lng: 78.2676,

    location:
      "River Rafting Rishikesh",
  },
  {
  name: "Ganga Cafe",
  type: "Cafe",

  rating: "4.7",

  image:
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/fc/d9/89/chillout-ganga-cafe.jpg?w=900&h=500&s=1",

  lat: 30.1325,
  lng: 78.3240,

  location:
    "Ganga View Cafe Rishikesh",
},
{
  name: "Neer Waterfall",
  type: "Waterfall",

  rating: "4.8",

  image:
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/35/48/57/wanderer-gourav-bnqkjirhf1s.jpg?w=1100&h=600&s=1",

  lat: 30.1035,
  lng: 78.3382,

  location:
    "Neer Waterfall Rishikesh",
},
{
  name: "Cliff Jump Point",
  type: "Adventure",

  rating: "4.9",

  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXLNUlxA-WO4bY9LiqOz-lyF1vLAR5s7B75w&s",

  lat: 30.0860,
  lng: 78.2671,

  location:
    "Shivpuri Rishikesh",
},

],

};

const handleSearch = async (
  placeName = search
) => {
  try {
setLoading(true);
if (placesRef.current) {

  placesRef.current.scrollTo({

    top: 0,

    behavior: "smooth",

  });

}
setTimeout(() => {

  setLoading(false);

}, 2500);
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${placeName}`
  );

  const data = await res.json();

  if (data.length > 0) {

    setDestination({

  lng: parseFloat(data[0].lon),

  lat: parseFloat(data[0].lat),

});
const routeRes = await fetch(

  "https://api.openrouteservice.org/v2/directions/driving-car/geojson",

  {

    method: "POST",

    headers: {

      Authorization: ORS_API_KEY,

      "Content-Type":
        "application/json",

      Accept:
        "application/json, application/geo+json, application/gpx+xml, img/png; charset=utf-8",

    },

   body: JSON.stringify({

 coordinates: [

  [
    userLocation.lng,
    userLocation.lat,
  ],

  [
    Number(data[0].lon),
    Number(data[0].lat),
  ],

],

}),

  }

);

const routeData =
  await routeRes.json();
console.log(routeData);
if (
  routeData.features &&
  routeData.features.length > 0
) {
const summary =
  routeData.features[0].properties.summary;

setTripInfo({

  distance:
    (summary.distance / 1000).toFixed(0),

  duration:
    (summary.duration / 3600).toFixed(1),

});
  setRouteGeoJSON({
    type: "Feature",
    geometry:
      routeData.features[0].geometry,
  });
  setLoading(false);
const bounds = bbox(
  routeData.features[0]
);

setViewState({

  longitude:
    (bounds[0] + bounds[2]) / 2,

  latitude:
    (bounds[1] + bounds[3]) / 2,

  zoom: 7,

  pitch: 45,

  bearing: 10,

  transitionDuration: 3000,

});
setLoading(false);
}
  }
  }
catch (error) {

  console.log(
    "Route Fetch Error:",
    error
  );
}
finally {
  setLoading(false);
}

};

  return (

    <div className="min-h-screen bg-[#d8d2c6] pb-16">

      {/* NAVBAR */}
  <div className="
fixed
left-1/2
top-3
z-50
flex
h-[72px]
w-[92%]
max-w-7xl
-translate-x-1/2
items-center
justify-center
gap-16
rounded-full
border
border-white/10
bg-black/20
px-6
backdrop-blur-2xl
shadow-lg
">

  <div className="flex items-center gap-3">

    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef2ff] text-sm">

      ✈️

    </div>

    <div>

      <h2 className="text-2xl font-bold leading-none text-[#1f2937]">

        Wanderly

      </h2>

      <p className="text-[15px] text-gray-500">

        Explore Beautifully

      </p>

    </div>

  </div>

       <div className="
  flex
  items-center
  gap-10
  text-xl
  font-semibold
  text-[#1f2937]
">

  <button

    onClick={() =>
      window.location.href =
        "/dashboard"
    }

    className="
      transition-all
      hover:text-blue-600
    "
  >

    Dashboard

  </button>

  <button

    onClick={() =>
      window.location.href =
        "/hiddenplaces"
    }

    className="
      transition-all
      hover:text-blue-600
    "
  >

    Hidden Places

  </button>

  <button

    onClick={() =>
      window.location.href =
        "/planner"
    }

    className="
      transition-all
      hover:text-blue-600
    "
  >

    Planner

  </button>

  <button

    onClick={() =>
      window.location.href =
        "/budget"
    }

    className="
      transition-all
      hover:text-blue-600
    "
  >

    Budget

  </button>

  <button

    onClick={() =>
      window.location.href =
        "/map"
    }

    className="
      rounded-full
      bg-white
      px-5
      py-2.5
      shadow-md
    "
  >

    Map

  </button>

  <button

    onClick={() =>
      window.location.href =
        "/login"
    }

    className="px-5 py-2 text-white hover:text-cyan-300 transition-all"
  >

    Logout

  </button>

  <div className="
flex
h-11
w-11
items-center
justify-center
rounded-full
border
border-white/20
bg-white/10
text-white
backdrop-blur-xl
">

   {initial}

  </div>

</div>

      </div>

      {/* MAIN CONTAINER */}
      <div className="mx-auto max-w-[1450px] px-6 pt-36">

        {/* TRENDING */}
        <div className="grid grid-cols-4 gap-6">

          {trendingPlaces.map((place, index) => (

         <div
  key={index}
onClick={() => {
setSearch(place.name);

handleSearch(place.name);
  setViewState({

    longitude: place.lng,

    latitude: place.lat,

    zoom: 12,

    pitch: 55,

    bearing: 20,

    transitionDuration: 2500,

  });

}}

  className="group relative h-[240px] cursor-pointer overflow-hidden rounded-[28px]"
            >

              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-6 left-6 z-10 text-white">

                <p className="text-lg text-white/80">

                  Trending Destination

                </p>

                <h2 className="mt-2 text-5xl font-bold">

                  {place.name}

                </h2>

              </div>

            </div>

          ))}

        </div>

        {/* FILTERS */}
        <div className="mt-8 flex gap-4 overflow-x-auto">

  {[
    "All",
    "Adventure",
    "Cafe",
    "Mountain",
    "Waterfall",
    "Luxury",
    "Palace",
  ].map((item, index) => (

    <button
      key={index}

      onClick={() =>
        setSelectedCategory(item)
      }

      className={`rounded-full px-7 py-3 text-lg font-semibold transition-all

      ${
        selectedCategory === item
          ? "bg-[#2563eb] text-white"
          : "bg-white text-black"
      }`}
    >

      {item}

    </button>

  ))}

</div>

        {/* SEARCH */}
        <div className="mt-8 flex items-center gap-5 rounded-[35px] bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.08)]">

          <input
            value={search}
            onChange={(e) => {

  setSearch(e.target.value);

  const filtered =
    allPlaces.filter((place) =>

      place
        .toLowerCase()
        .includes(
          e.target.value.toLowerCase()
        )

    );

  setSuggestions(filtered);

}}
            placeholder="Search place..."
            className="flex-1 bg-transparent px-4 text-2xl outline-none"
          />

         <button
  onClick={handleSearch}
  className="rounded-full bg-[#2563eb] px-10 py-4 text-xl font-semibold text-white">

            {loading ? "Searching..." : "Search"}

          </button>

       

        </div>
        {suggestions.length > 0 && (

  <div className="
    mt-3
    overflow-hidden
    rounded-[24px]
    bg-white
    shadow-xl
  ">

    {suggestions.map((item, index) => (

      <div
        key={index}

        onClick={() => {

          setSearch(item);

          setSuggestions([]);

          handleSearch(item);

        }}

        className="
          cursor-pointer
          px-6
          py-4
          text-lg
          transition-all
          hover:bg-gray-100
        "
      >

        {item}

      </div>

    ))}

  </div>

)}

       

   {/* MAIN CONTENT */}

<div className="mt-8 grid grid-cols-[260px_1fr_290px] gap-6 items-stretch">

  {/* LEFT PANEL */}

<div className="flex h-[820px] flex-col justify-between">

    <div className="rounded-[30px] bg-white p-6 shadow-sm">

      <h2 className="text-3xl font-bold text-gray-900">
        🌍 Destination
      </h2>

      <div className="mt-6 rounded-[24px] bg-gray-50 p-5">

        <p className="text-sm text-gray-500">
          Search
        </p>

        <h3 className="mt-2 text-3xl font-bold">
          {search}
        </h3>

      </div>

      <div className="mt-4 rounded-[24px] bg-gray-50 p-5">

        <p className="text-sm text-gray-500">
          Weather
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          🌡 {temp}°C
        </h3>

        <p className="mt-1 text-gray-500">
          Clouds
        </p>

      </div>
<div className="mt-4 rounded-[24px] bg-gray-50 p-5">

  <p className="text-sm text-gray-500">
    Distance
  </p>

  <h3 className="mt-2 text-2xl font-bold">
    {tripInfo.distance} KM
  </h3>

</div>

<div className="mt-4 rounded-[24px] bg-gray-50 p-5">

  <p className="text-sm text-gray-500">
    Estimated Time
  </p>

  <h3 className="mt-2 text-2xl font-bold">
    {tripInfo.duration} Hours
  </h3>

</div>
<div className="mt-5 rounded-[24px] bg-gray-50 p-5">

  <p className="text-sm text-gray-500">
    Route Timeline
  </p>

  <div className="mt-5 flex items-start gap-4">

    <div className="flex flex-col items-center">

      <div className="
        h-4
        w-4
        rounded-full
        bg-blue-500
      " />

      <div className="
        h-20
        w-[3px]
        bg-blue-200
      " />

      <div className="
        h-4
        w-4
        rounded-full
        bg-green-500
      " />

    </div>

    <div className="flex flex-col justify-between h-28">

      <div>

        <p className="text-xs text-gray-400">
          Start
        </p>

        <h3 className="font-bold">
          Pune
        </h3>

      </div>

      <div>

        <p className="text-xs text-gray-400">
          Destination
        </p>

        <h3 className="font-bold">
          {search}
        </h3>

      </div>

    </div>

  </div>

</div>
    </div>

  </div>

  {/* CENTER MAP */}

  <div
  className="
    relative
    overflow-hidden
    rounded-[36px] shadow-xl h-[820px] bg-black"
>
 <Map
 interactive={true}
key="map"
  projection="mercator"

  renderWorldCopies={false}

initialViewState={viewState}

onMove={(evt) =>
  setViewState(evt.viewState)
}
  mapLib={maplibregl}
mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
 style={{
  width: "100%",
  height: "820px",
  pointerEvents: "auto",
}}
>

  <NavigationControl position="top-right" />
  {routeGeoJSON && (

  <Source
    id="route"
    type="geojson"
   data={routeGeoJSON}
  >

    <Layer
      id="route-layer"
      type="line"
      paint={{
        "line-color": "#3b82f6",
        "line-width": 6,
        "line-blur": 0.5,
        "line-opacity": 0.9,
      }}
    />

  </Source>

)}
<Marker
  longitude={destination.lng}
  latitude={destination.lat}
  anchor="center"
>

  <div className="relative flex items-center justify-center">

    <div className="
      absolute
      h-14
      w-14
      animate-ping
      rounded-full
      bg-blue-500/40
    " />

    <div className="
      h-5
      w-5
      rounded-full
      bg-blue-500
      border-4
      border-white
      shadow-[0_0_25px_rgba(59,130,246,0.9)]
    " />

  </div>

</Marker>

  {hiddenPlaces[search]
  ?.filter((place) =>

    selectedCategory === "All"
      ? true
      : place.type === selectedCategory

  )

  .map(
    (place, index) => (

      <Marker

        key={index}

        longitude={place.lng}

        latitude={place.lat}

        anchor="bottom"

      >

        <div className="
  flex
  items-center
  justify-center
  rounded-full
  bg-black/70
  p-2
  shadow-xl
  backdrop-blur-md
">

          {place.type === "Cafe" ? (
  <Coffee
  size={20}
  color="#ffffff"
  strokeWidth={2.5}
/>
) : place.type === "Mountain" ? (
 <Mountain
  size={20}
  color="#ffffff"
  strokeWidth={2.5}
/>
) : place.type === "Lake" ? (
  <Waves
  size={20}
  color="#38bdf8"
  strokeWidth={2.5}
/>
 ) : place.type === "Forest" ? (
  <Trees
    size={20}
    color="#22c55e"
    strokeWidth={2.5}
  />
) : place.type === "Palace" ? (
  <Building2
  size={20}
  color="#facc15"
  strokeWidth={2.5}
/>
) : (
  ""
)}
        </div>

      </Marker>

    )
  )}

</Map>

  </div>

  {/* RIGHT PANEL */}

 <div
  ref={placesRef}
  className="space-y-5 h-[820px] overflow-y-auto pr-2"
>

   {hiddenPlaces[search]
  ?.filter((place) =>

    selectedCategory === "All"
      ? true
      : place.type === selectedCategory

  ).length === 0 ? (

    <div className="
      flex
      h-[300px]
      flex-col
      items-center
      justify-center
      rounded-[30px]
      bg-white
      text-center
      shadow-sm
    ">

      <h2 className="text-3xl font-bold">
        😔
      </h2>

      <p className="mt-3 text-lg font-semibold">
        No places found
      </p>

      <p className="mt-1 text-gray-500">
        Try another category
      </p>

    </div>

 ) : (

  hiddenPlaces[search]

    ?.filter((place) =>

      selectedCategory === "All"
        ? true
        : place.type === selectedCategory

    )

    .map((place, index) => (

      <div
        key={index}

        className="
          group
          rounded-[30px]
          bg-white
          p-4
          shadow-sm
          transition-all
          duration-500
          hover:-translate-y-3
          hover:shadow-[0_25px_60px_rgba(0,0,0,0.18)]
          hover:scale-[1.02]
        "
      >

        <img
          src={place.image}
          alt={place.name}
          className="
            h-[160px]
            w-full
            rounded-[22px]
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <h2 className="mt-4 text-2xl font-bold">
          {place.name}
        </h2>

        <p className="mt-1 text-gray-500">
          {place.type}
        </p>
<a
  href={`https://www.google.com/maps/search/?api=1&query=${place.location}`}

  target="_blank"

  rel="noreferrer"

  className="
    mt-5
    inline-flex
    items-center
    justify-center
    rounded-2xl
    bg-gradient-to-r
    from-blue-600
    to-cyan-500
    px-5
    py-3
    text-lg
    font-semibold
    text-white
    shadow-lg
    transition-all
    duration-300
    hover:scale-105
  "
>

  🌍 Explore

</a>
      </div>

    ))

)}
  </div>

</div>

      </div>

    </div>

  );
}
export default MapView;
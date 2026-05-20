import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

function MyTrips() {

  const [trips, setTrips] =
  useState([]);

  const [editingTrip,
setEditingTrip] =
useState(null);

const [updatedBudget,
setUpdatedBudget] =
useState("");

const [loading,
setLoading] =
useState(true);

  useEffect(() => {

    fetchTrips();

  }, []);

  const fetchTrips =
  async () => {

    try {

      const user =
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      );

      const response =
      await axios.get(

        `http://localhost:5000/api/trips/${user.email}`

      );

      setTrips(
        response.data
      );

      setLoading(false);

    } catch (error) {

      console.log(error);

    }

  };
const handleDelete =
async (id) => {

  try {

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.delete(

      `http://localhost:5000/api/trips/${id}`,

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    alert(
      "Trip Deleted 😎🔥"
    );

    fetchTrips();

  } catch (error) {

    console.log(error);

    alert(
      "Delete Failed 😭"
    );

  }

};
const handleUpdate =
async (id) => {

  try {

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.put(

      `http://localhost:5000/api/trips/${id}`,

      {
        budget:
        updatedBudget
      },

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    alert(
      "Trip Updated 😎🔥"
    );

    setEditingTrip(null);

    fetchTrips();

  } catch (error) {

    console.log(error);

    alert(
      "Update Failed 😭"
    );

  }

};
if (loading) {

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <h1 className="text-3xl font-bold">

        Loading Trips... 😎🔥

      </h1>

    </div>

  );

}
  return (

   <div className="relative min-h-screen overflow-hidden bg-black">

  {/* BACKGROUND IMAGE */}

  <img
    src="https://cf-images.assettype.com/nationalherald%2F2026-01-27%2Fhte848m8%2FGa9b3SakAAFrcf.jpg?rect=0%2C0%2C2631%2C1480&auto=format%2Ccompress&fmt=webp&w=1200"
    alt="Travel"
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* DARK OVERLAY */}

  <div className="absolute inset-0 bg-black/60" />

  {/* CONTENT */}

  <div className="relative z-8 px-8 pb-8 pt-40">

      <h1 className="mb-10 text-5xl font-bold text-white">

        My Trips 😎🔥

      </h1>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

        {trips.map((trip) => (

         <div
  key={trip._id}
  className="group overflow-hidden rounded-[35px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-2"
>

  {/* IMAGE */}

  <div className="relative h-[250px] overflow-hidden">

    <img
      src="https://www.anubhavvacations.in/blog/wp-content/uploads/2025/01/kashmir-featured.webp"
      alt="Trip"
      className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

    <div className="absolute bottom-0 left-0 p-6 text-white">

      <h2 className="text-4xl font-bold">

        {trip.destination}

      </h2>

      <p className="mt-2 text-white/80">

        ✨ Dream Destination

      </p>

    </div>

  </div>

  {/* CONTENT */}

  <div className="p-6">

    <p className="text-lg">

      💰 Budget:
      ₹{trip.budget}

    </p>

    <p className="mt-3 text-lg">

      📅 Start:
      {trip.startDate}

    </p>

    <p className="mt-2 text-lg">

      📅 End:
      {trip.endDate}

    </p>

    {/* BUTTONS */}

    <div className="mt-6 flex gap-3">

      <button

        onClick={() => {

          setEditingTrip(
            trip._id
          );

          setUpdatedBudget(
            trip.budget
          );

        }}

        className="rounded-full bg-[#2c3930] px-6 py-3 text-white transition-all hover:scale-[1.03]"

      >

        Edit

      </button>

      <button

        onClick={() =>
          handleDelete(
            trip._id
          )
        }

        className="rounded-full bg-red-500 px-6 py-3 text-white transition-all hover:scale-[1.03]"

      >

        Delete

      </button>

    </div>

    {/* EDIT INPUT */}

    {editingTrip ===
    trip._id && (

      <div className="mt-5">

        <input

          type="text"

          value={updatedBudget}

          onChange={(e) =>
            setUpdatedBudget(
              e.target.value
            )
          }

          className="w-full rounded-2xl border p-4 outline-none"

        />

        <button

          onClick={() =>
            handleUpdate(
              trip._id
            )
          }

          className="mt-4 rounded-full bg-green-500 px-6 py-3 text-white"

        >

          Save Changes

        </button>

      </div>

    )}

  </div>

</div>

        ))}

      </div>
</div>
    </div>

  );

}


export default MyTrips;
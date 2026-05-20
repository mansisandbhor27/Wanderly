import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import Navbar from "../components/Navbar";
function Favorites() {
 const [favorites,
setFavorites] =
useState([]);

useEffect(() => {

  fetchFavorites();

}, []);

const fetchFavorites =
async () => {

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

    const response =
    await axios.get(

      `http://localhost:5000/api/favorites/${user.email}`,

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    setFavorites(
      response.data
    );

  } catch (error) {

    console.log(error);

  }

};

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1f2937]">

      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-40 pb-20">

        <div className="mb-14 text-center">

          <p className="text-sm uppercase tracking-[6px] text-[#7c7b75]">

            Saved Destinations

          </p>

          <h1 className="mt-5 text-5xl font-semibold md:text-7xl">

            Your Favorite Places

          </h1>

        </div>

        {favorites.length === 0 ? (
          <div className="rounded-[40px] bg-white p-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

            <h2 className="text-3xl font-semibold">

              No Favorites Yet 😭

            </h2>

            <p className="mt-4 text-[#6b7280]">

              Save beautiful destinations to
              see them here.

            </p>

          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {favorites.map((place, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[35px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
              >

                <img
                  src={place.image}
                  alt={place.title}
                  className="h-[260px] w-full object-cover"
                />

                <div className="p-8">

                  <h2 className="text-3xl font-semibold">
                    

                    {place.title}

                  </h2>
<button
  onClick={async () => {

  try {

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.delete(

      `http://localhost:5000/api/favorites/${place._id}`,

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    fetchFavorites();

  } catch (error) {

    console.log(error);

  }

}}
  className="mt-5 rounded-full bg-red-500 px-5 py-3 font-medium text-[#1f2937] transition-all hover:scale-[1.03]"
>

  🗑 Remove Favorite

</button>
                  <p className="mt-4 text-[#6b7280]">

                   {place.location}

                  </p>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Favorites;
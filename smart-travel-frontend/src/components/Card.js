function Card({ place, onFav, isFav }) {
  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl shadow p-4 relative hover:shadow-lg transition">

      {/* ❤️ Favorite Button */}
      {onFav && (
        <button
          onClick={() => onFav(place)}
          className="absolute top-2 right-2 text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      )}

      {/* Image */}
      <img
        src={place.image}
        alt={place.name}
        className="w-full h-40 object-cover rounded"
      />

      {/* Info */}
      <h2 className="text-lg font-bold mt-2">{place.name}</h2>
      <p className="text-gray-500 dark:text-gray-300">
        {place.location}
      </p>

      {/* ⭐ Rating */}
      <p className="text-yellow-500 font-semibold mt-1">
        ⭐ {place.rating || "N/A"}
      </p>
    </div>
  );
}

export default Card;
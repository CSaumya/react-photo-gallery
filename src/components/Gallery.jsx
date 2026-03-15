import { useState, useCallback, useMemo, useReducer } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer, initialState } from "../reducers/favouriteReducer";

function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [state, dispatch] = useReducer(favouriteReducer, initialState);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFavourite = (photo) => {
    dispatch({
      type: "TOGGLE_FAVOURITE",
      payload: photo
    });
  };

  const isFavourite = (id) => {
    return state.favourites.some((photo) => photo.id === id);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin h-12 w-12 border-4 border-gray-300 border-t-black rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-red-500 text-center mt-10">
        Error: {error}
      </p>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Photo Gallery
      </h1>

      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search by author..."
          value={search}
          onChange={handleSearch}
          className="border rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {state.favourites.length > 0 && (
        <div className="mb-10">

          <h2 className="text-2xl font-semibold mb-4 text-red-500">
            ❤️ Favourites
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {state.favourites.map((photo) => (
              <div
                key={photo.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >

                <img
                  src={photo.download_url}
                  alt={photo.author}
                  className="w-full h-40 object-cover"
                />

                <div className="p-3 flex justify-between items-center">

                  <p className="text-sm font-semibold">
                    {photo.author}
                  </p>

                  <button
                    onClick={() => toggleFavourite(photo)}
                    className="text-xl"
                  >
                    ❤️
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {filteredPhotos.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">
            No photos found
          </p>
        ) : (
          filteredPhotos.map((photo) => {

            const fav = isFavourite(photo.id);

            return (
              <div
                key={photo.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >

                <img
                  src={photo.download_url}
                  alt={photo.author}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4 flex justify-between items-center">

                  <p className="text-sm font-semibold">
                    {photo.author}
                  </p>

                  <button
                    onClick={() => toggleFavourite(photo)}
                    className="text-xl"
                  >
                    {fav ? "❤️" : "🤍"}
                  </button>

                </div>

              </div>
            );
          })
        )}

      </div>

    </div>
  );
}

export default Gallery;
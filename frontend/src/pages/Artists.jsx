import React from "react";
import { useFetch } from "../hooks/useFetch";
import { getArtists } from "../api/apiClient";

const Artists = () => {
  const { data, loading } = useFetch(getArtists);

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Artists</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="border px-4 py-2 text-left">Genre</th>
            </tr>
          </thead>
          <tbody>
            {data.map(artist => (
              <tr key={artist._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{artist.name}</td>
                <td className="border px-4 py-2">{artist.genre}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Artists;

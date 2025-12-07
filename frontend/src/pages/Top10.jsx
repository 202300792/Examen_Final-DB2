import React from "react";
import { useFetch } from "../hooks/useFetch";
import { getTopStreams } from "../api/apiClient";
import ChartCard from "../components/ChartCard";

const Top10 = () => {
  const { data, loading } = useFetch(getTopStreams);

  const processedData = data.map(item => ({
    song_id: item.song[0]?.title || item._id,
    total: item.total
  }));

  return (
    <div>
      {loading ? <p>Loading...</p> : <ChartCard title="Top 10 Songs" data={processedData} dataKey="total" nameKey="song_id" />}
    </div>
  );
};

export default Top10;

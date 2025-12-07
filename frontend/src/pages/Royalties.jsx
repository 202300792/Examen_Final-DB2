import React from "react";
import { useFetch } from "../hooks/useFetch";
import { getStreams } from "../api/apiClient";
import ChartCard from "../components/ChartCard";

const Royalties = () => {
  const { data, loading } = useFetch(getStreams);

  const processedData = data.reduce((acc, cur) => {
    const index = acc.findIndex(item => item.song_id === cur.song_id);
    if(index >= 0) acc[index].count += 1;
    else acc.push({ song_id: cur.song_id, count: 1 });
    return acc;
  }, []);

  return (
    <div>
      {loading ? <p>Loading...</p> : <ChartCard title="Royalties" data={processedData} dataKey="count" nameKey="song_id" />}
    </div>
  );
};

export default Royalties;

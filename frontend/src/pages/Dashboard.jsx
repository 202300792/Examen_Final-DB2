import React from "react";
import Royalties from "./Royalties";
import Top10 from "./Top10";
import Artists from "./Artists";
import Users from "./Users";

const Dashboard = () => {
  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      <Royalties />
      <Top10 />
      <Artists />
      <Users />
    </div>
  );
};

export default Dashboard;

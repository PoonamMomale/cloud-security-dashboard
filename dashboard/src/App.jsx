import React from "react";
import Dashboard from "./Components/Dashboard.jsx";
import Header from "./Layout/Header.jsx";

export default function App() {
  return (
    <>
      <Header />
      <div className="min-h-screen p-4">
        <Dashboard />
      </div>
    </>
  );
}

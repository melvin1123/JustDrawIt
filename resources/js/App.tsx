  import React from 'react';
  import { Route, Routes } from "react-router-dom";
  import "../css/app.css";
  import Navbar from "./components/layout/Navbar";
  import Sidebar from "./components/layout/Sidebar";
  import ChallengeView from "./pages/ChallengeView";
  import Gallery from "./pages/Gallery";
  import ChallengeList from "./pages/ChallengeList";
  import Home from "./pages/Home";
  import ChallengeAdd from "./pages/ChallengeAdd";
  import { createRoot } from 'react-dom/client';

  function App() {
    return (
      <>
        <div className="bg-jdbase overflow-x-hidden ">
          <Navbar />
          <Sidebar />
          {/* Home Contents */}
          <main className="ml-13 w-full p-10 min-h-screen h-full border-2 ">
            <Routes>
              <Route path="/" element={<Home />}/>
              <Route path="/challenge" element={<ChallengeList />}/>
              <Route path="/challenge/:id" element={<ChallengeView />}/>
              <Route path="/challenge/add" element={<ChallengeAdd />}/>
              <Route path="/gallery" element={<Gallery />}/>
            </Routes>
          </main>
        </div>
      </>
    );
  }

  export default App;


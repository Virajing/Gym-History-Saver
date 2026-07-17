import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import History from "./pages/History";
import Settings from "./pages/Setting";
import Details from "./pages/Details";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/history" element={<History />} />

          <Route path="/settings" element={<Settings />} />

          <Route
            path="/details/:exercise"
            element={<Details />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
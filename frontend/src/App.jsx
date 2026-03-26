import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import Purchases from "./components/Purchases/Purchases";
import Transfers from "./components/Transfers/Transfers";
import Assignments from "./components/Assignments/Assignments";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/purchases" element={<Purchases />} />

        <Route path="/transfers" element={<Transfers />} />

        <Route path="/assignments" element={<Assignments />} />
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

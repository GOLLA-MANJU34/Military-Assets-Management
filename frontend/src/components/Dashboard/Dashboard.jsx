import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [assets, setAssets] = useState([]);
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // run only once
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    // if not logged in redirect
    if (!token) {
      navigate("/");
      return;
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const fetchAssets = async () => {
      try {
        const res = await API.get("/assets");

        const data = res.data.data || [];

        setAssets(data);
        setFilteredAssets(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, [navigate]);

  // separate async function

  // filter search
  useEffect(() => {
    if (!search) {
      setFilteredAssets(assets);
      return;
    }

    const result = assets.filter(
      (asset) =>
        asset.assetName.toLowerCase().includes(search.toLowerCase()) ||
        asset.base.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredAssets(result);
  }, [search, assets]);

  // logout
  const logout = () => {
    localStorage.clear();

    navigate("/");
  };

  // calculations
  const totalQuantity = assets.reduce((sum, a) => sum + a.quantity, 0);

  const totalBases = new Set(assets.map((a) => a.base)).size;

  if (loading) {
    return <h3>Loading dashboard...</h3>;
  }

  return (
    <div className="dashboard">
      <div className="header">
        <h2 className="military-heading">Military Asset Dashboard</h2>

        <div>
          <span className="role">{user?.role}</span>

          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {/* summary */}
      <div className="summary">
        <div className="card">
          <h4>Total Asset Types</h4>

          <p>{assets.length}</p>
        </div>

        <div className="card">
          <h4>Total Quantity</h4>

          <p>{totalQuantity}</p>
        </div>

        <div className="card">
          <h4>Total Bases</h4>

          <p>{totalBases}</p>
        </div>
      </div>

      {/* search */}
      <input
        className="search"
        placeholder="Search asset or base..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* table */}
      <table>
        <thead>
          <tr>
            <th>Asset</th>

            <th>Category</th>

            <th>Base</th>

            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssets.map((asset) => (
            <tr key={asset._id}>
              <td>{asset.assetName}</td>

              <td>{asset.category}</td>

              <td>{asset.base}</td>

              <td>{asset.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;

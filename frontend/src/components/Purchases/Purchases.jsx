import { useEffect, useState } from "react";

import API from "../../api/axios";

import "./Purchases.css";

function Purchases() {
  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    asset: "",
    quantity: "",
    base: "",
  });

  useEffect(() => {
    const fetchAssets = async () => {
      const res = await API.get("/assets");

      setAssets(res.data.data);
    };
    fetchAssets();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/purchases", form);

    alert("Purchase added");
  };

  return (
    <div className="purchase">
      <h2>Purchase Asset</h2>

      <form onSubmit={handleSubmit}>
        <select name="asset" onChange={handleChange}>
          <option>Select asset</option>

          {assets.map((a) => (
            <option value={a._id}>{a.assetName}</option>
          ))}
        </select>

        <input name="quantity" placeholder="quantity" onChange={handleChange} />

        <input name="base" placeholder="base" onChange={handleChange} />

        <button>add purchase</button>
      </form>
    </div>
  );
}

export default Purchases;

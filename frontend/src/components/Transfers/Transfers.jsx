import { useEffect, useState } from "react";

import API from "../../api/axios";

import "./Transfers.css";

function Transfers() {
  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    asset: "",
    quantity: "",
    fromBase: "",
    toBase: "",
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

    await API.post("/transfers", form);

    alert("Transfer successful");
  };

  return (
    <div className="transfer">
      <h2>Transfer Asset</h2>

      <form onSubmit={handleSubmit}>
        <select name="asset" onChange={handleChange}>
          <option>Select asset</option>

          {assets.map((a) => (
            <option value={a._id}>{a.assetName}</option>
          ))}
        </select>

        <input name="quantity" placeholder="quantity" onChange={handleChange} />

        <input
          name="fromBase"
          placeholder="from base"
          onChange={handleChange}
        />

        <input name="toBase" placeholder="to base" onChange={handleChange} />

        <button>transfer</button>
      </form>
    </div>
  );
}

export default Transfers;

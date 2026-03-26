import { useEffect, useState } from "react";

import API from "../../api/axios";

import "./Assignments.css";

function Assignments() {
  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    asset: "",
    quantity: "",
    assignedTo: "",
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

    await API.post("/assignments", form);

    alert("Assignment done");
  };

  return (
    <div className="assignment">
      <h2>Assign Asset</h2>

      <form onSubmit={handleSubmit}>
        <select name="asset" onChange={handleChange}>
          <option>Select asset</option>

          {assets.map((a) => (
            <option value={a._id}>{a.assetName}</option>
          ))}
        </select>

        <input name="quantity" placeholder="quantity" onChange={handleChange} />

        <input
          name="assignedTo"
          placeholder="assigned to"
          onChange={handleChange}
        />

        <input name="base" placeholder="base" onChange={handleChange} />

        <button>assign</button>
      </form>
    </div>
  );
}

export default Assignments;

import "./Popup.css";

function Popup({ data, close }) {
  return (
    <div className="popup-bg">
      <div className="popup-box">
        <h3>Asset Details</h3>

        <p>Name: {data.assetName}</p>

        <p>Base: {data.base}</p>

        <p>Quantity: {data.quantity}</p>

        <button onClick={close}>close</button>
      </div>
    </div>
  );
}

export default Popup;

import { useEffect, useState } from "react";

function App() {
  const [price, setPrice] = useState(null);
  const [time, setTime] = useState("");

  const fetchGoldPrice = async () => {
    const res = await fetch("https://api.gold-api.com/price/XAU");
    const data = await res.json();

    setPrice(data.price);
    setTime(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    fetchGoldPrice();
  }, []);

  return (
    <div style={{textAlign:"center", marginTop:"100px", fontFamily:"Arial"}}>
      <h1>Live Gold Rate</h1>

      {price ? (
        <>
          <h2>${price} / oz</h2>
          <p>Last Updated: {time}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}

      <button onClick={fetchGoldPrice}>Refresh</button>
    </div>
  );
}

export default App;
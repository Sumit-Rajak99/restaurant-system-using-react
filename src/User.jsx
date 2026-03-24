import axios from "axios";
import { useEffect, useState } from "react";

function User() {
   const [name, setName] = useState("");
  const [seat, setSeat] = useState("");
  const [cart, setCart] = useState([]);
  const [seats, setSeats] = useState([]); 

  const menu = [
    { id: 1, name: "Pizza", price: 200 },
    { id: 2, name: "Burger", price: 120 },
  ];

  //  seats fetch
  useEffect(() => {
    axios.get("http://localhost:3000/seats")
      .then((res) => setSeats(res.data))
      .catch((err) => console.log(err));
  }, []);

  function addItem(item) {
    setCart([...cart, item]);
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  function handleSubmit(e) {
  e.preventDefault();

  if (!seat) {
    alert("Select seat");
    return;
  }

  if (cart.length === 0) {
    alert("Add item first");
    return;
  }

  const data = {
    name,
    seat,
    cart,
    total,
  };

  console.log("Sending:", data); 

  axios.post("http://localhost:3000/bookings", data)
    .then((res) => {
      console.log(res.data);
      alert("Saved");
    })
    .catch((err) => {
      console.log(err);
      alert("Error");
    });
}

  return (
    <form onSubmit={handleSubmit} className="p-5">

      {/* Seat Selection */}
      <h2>Select Seat</h2>
      <h2 className="text-xl mb-2">Enter Name</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="border p-2 mb-4 block"
      />
      <select
        value={seat}
        onChange={(e) => setSeat(e.target.value)}
        className="border p-2 mb-3"
      >
        <option value="">Select</option>

        {seats.map((s) => (
          <option key={s.id} value={s.number}>
            Seat {s.number}
          </option>
        ))}

      </select>

      {/* Menu */}
      <h2>Menu</h2>
      {menu.map((item) => (
        <div key={item.id}>
          {item.name} ₹{item.price}
          <button
            type="button"
            onClick={() => addItem(item)}
            className="ml-2 bg-green-400 px-2"
          >
            Add
          </button>
        </div>
      ))}

      <h3 className="mt-3">Total: ₹{total}</h3>

      <button type="submit" className="mt-3 bg-blue-500 text-white p-2">
        Confirm Booking
      </button>

    </form>
  );
}

export default User;
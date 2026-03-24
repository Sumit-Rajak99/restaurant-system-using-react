import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [seats, setSeats] = useState([]);
  const [newSeat, setNewSeat] = useState("");

  //  Fetch all data
  function getData() {
    axios.get("http://localhost:3000/bookings")
      .then((res) => setBookings(res.data));

    axios.get("http://localhost:3000/seats")
      .then((res) => setSeats(res.data));
  }

  useEffect(() => {
    getData();
  }, []);

  //  Add new seat (CORRECT API)
  function addSeat() {
    if (!newSeat) {
      alert("Enter seat number");
      return;
    }

    axios.post("http://localhost:3000/seats", { number: newSeat })
      .then(() => {
        alert("Seat Added");
        setNewSeat("");
        getData();
      })
      .catch(() => alert("Error"));
  }

  return (
    <div className="p-5">

      <h2 className="text-xl font-bold mb-3">Admin Panel</h2>

      {/* Add Seat */}
      <div className="mb-4">
        <input
          type="number"
          placeholder="New Seat Number"
          value={newSeat}
          onChange={(e) => setNewSeat(e.target.value)}
          className="border p-2 mr-2"
        />
        <button onClick={addSeat} className="bg-green-500 text-white p-2">
          Add Seat
        </button>
      </div>

      {/* Seats List */}
      <h3 className="font-bold">All Seats</h3>
      <ul className="mb-4">
        {seats.map((s) => (
          <li key={s.id}>Seat {s.number}</li>
        ))}
      </ul>

      {/* Booking List */}
      <h3 className="font-bold">Bookings</h3>
      <table border="1" className="w-full text-center">
        <thead>
          <tr>
            <th>name</th>
            <th>Seat</th>
            <th>Status</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.seat}</td>
              <td>Booked</td>
              <td>₹{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Admin;
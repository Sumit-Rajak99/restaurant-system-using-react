import { Route, Routes } from "react-router-dom";
import Login from "./Login";
import Admin from "./Admin";
import User from "./User";



function App() {
  return (
    <>
    
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/user" element={<User />} />

      </Routes>
    </>
  );
}

export default App;
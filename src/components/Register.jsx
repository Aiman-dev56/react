import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");
    navigate("/login");
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form onSubmit={handleRegister} className="p-6 w-[300px] rounded-md ">
        <h2 className="text-xl font-bold mb-4">Register Yourself!</h2>

        <div>
          <label>Name:</label>
          <input
            className="w-full border p-2 mb-3"
            type="text"
            placeholder="Enter Your Name"
            onChange={(e) => setName(e.target.value)}   // FIXED
            required
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            className="w-full border p-2 mb-3"
            type="email"
            placeholder="Enter Your Email"
            onChange={(e) => setEmail(e.target.value)}  // FIXED
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            className="w-full border p-2 mb-3"
            type="password"
            placeholder="Enter Your Password"
            onChange={(e) => setPassword(e.target.value)} // FIXED
            required
          />
        </div>

        <button className="bg-blue-500 p-2 text-white rounded-md w-full">
          Register
        </button>

        <p className="mt-3">
          Already have an account?{" "}
          <a className="text-blue-600" href="/login">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

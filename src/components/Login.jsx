import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user")); // must match your register page

    if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
      setError("Invalid Email or Password");
      return;
    }

    localStorage.setItem("auth", true);

    navigate("/"); // FIXED
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form onSubmit={handleLogin} className="p-6 border rounded-lg w-[300px]">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div>
          <label>Email:</label>
          <input
            className="border p-2 w-full mb-3"
            type="email"
            placeholder="Enter Your Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            className="border p-2 w-full mb-3"
            type="password"
            placeholder="Enter Your Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="bg-blue-600 text-white w-full p-2 rounded">Login</button>

        <p className="mt-3 text-sm text-center">
          Don't have an account?{" "}
          <a className="text-blue-600" href="/register">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

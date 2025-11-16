import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const isAuth = localStorage.getItem("auth");

    const handleSignIn = () => {
        if (isAuth) {
            // Logout
            localStorage.removeItem("auth");
            localStorage.removeItem("user");

            navigate("/login"); // redirect to login
        } else {
            // Go to login
            navigate("/login");
        }
    };

    return (
        <>
            <div className="flex h-[80px] justify-center text-center">
                <div className="w-[90%] bg-gray-500 h-[70px] rounded-b-lg flex justify-between p-2">
                    
                    {/* Logo */}
                    <div className="text-[2em] font-bold">
                        <h1>My Website</h1>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex gap-5 justify-center items-center text-center p-3">
                        <Link to="/">Home</Link>
                        <Link to="/About">About</Link>
                        <Link to="/Contact">Contact Us</Link>
                        <Link to="/Services">Our Services</Link>

                        {/* Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setDropdownOpen(true)}
                            onMouseLeave={() => setDropdownOpen(false)}
                        >
                            <button className="flex items-center">
                                Products
                                <svg
                                    className="ml-1 w-4 h-4 fill-current"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M5.25 7.5l4.5 4.5 4.5-4.5h-9z" />
                                </svg>
                            </button>

                            {dropdownOpen && (
                                <ul className="absolute left-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-10">
                                    <li>
                                        <Link
                                            to="/Web"
                                            className="block px-4 py-3 hover:bg-gray-800 hover:text-white"
                                        >
                                            Web Development
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/Flutter"
                                            className="block px-4 py-3 hover:bg-gray-800 hover:text-white"
                                        >
                                            Flutter
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/Uiux"
                                            className="block px-4 py-3 hover:bg-gray-800 hover:text-white"
                                        >
                                            Design
                                        </Link>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </nav>

                    {/* Sign In / Logout Button */}
                    <button
                        onClick={handleSignIn}
                        className="p-2 m-2 hover:bg-gray-800 bg-black text-white rounded-md"
                    >
                        {isAuth ? "Logout" : "Sign In"}
                    </button>

                </div>
            </div>
        </>
    );
}

export default Navbar;

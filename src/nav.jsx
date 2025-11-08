import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar({ setSearch, fav}) {
  const [isDarkMode, setIsDarkMode] = useState( localStorage.getItem("darkMode") === "true");
const navigate = useNavigate();

 useEffect(() => {
    document.body.className = isDarkMode ? "dark-mode" : "light-mode";
    localStorage.setItem("darkMode", isDarkMode);
  }, [isDarkMode]);
  return (
    <div className="navbar">
      <h1 onClick={()=>{  navigate("/") }}>🎬 MovieSearchApp</h1>
      <input
        type="text"
        placeholder="Search movie name.."
        className="search-input"
        onChange={(e) => setSearch(e.target.value)}
      />

       <button className="btn" onClick={() =>
         navigate("/favorites")}>
        ❤️ Go to Favourites ({fav.length})
      </button>

      <button
        className={`btn darkmode-btn ${isDarkMode ? "dark" : "light"}`}
        onClick={() => setIsDarkMode((prev) => !prev)}
      >
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}


export default Navbar;

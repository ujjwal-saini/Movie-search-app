import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useState,useEffect } from 'react'
import Navbar from './nav'
import Content from './Content'
import Footer from './Footer'
 import FavoritesPage from './FavoritesPage ';

function App() {
  const [search, setSearch] = useState("");
   const [fav, setFav] = useState([]);


  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFav(savedFavs);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(fav));
  }, [fav]);

  const favMovie = (movie) => {
    const exists = fav.find((item) => item.imdbID === movie.imdbID);
    if (exists) {
      setFav(fav.filter((item) => item.imdbID !== movie.imdbID));
    } else {
      setFav([...fav, movie]);
    }
  };


  return (
   <Router>
      <Navbar setSearch={setSearch} fav={fav} favMovie={favMovie} />
      <Routes>
        <Route path="/" element={<Content search={search} fav={fav} favMovie={favMovie} />} />
        <Route path="/favorites" element={<FavoritesPage fav={fav} favMovie={favMovie} />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App

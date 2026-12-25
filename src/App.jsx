import { useState } from "react";

import "./App.css";
import Head from "./components/Head";
import Body from "./components/Body";
import { Routes, Route } from "react-router-dom";
import TopRestaurants from "./components/TopRestaurants";
import RestaurantMenu from "./components/RestaurantMenu";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      <Route path="/" element={<Head />}>
        <Route path="/" element={<Body />} />
        <Route path="/restaurantmenu/:id" element={<RestaurantMenu />} />
      </Route>
    </Routes>
  );
}

export default App;

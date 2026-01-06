import RestaurantCard from "./RestaurantCard";
import restaurantList from "../utils/mockData.js";
import { useState } from "react";

const Body = () => {
 
    const [topRestaurants , setTopRestaurants] = useState(restaurantList);
  return (
    <div className="body">
      <div className="filter">
        <button className="filter-btn"
        onClick={() => {
            const filteredList = topRestaurants.filter(
                (restaurant) => restaurant.info.avgRating > 4
            );
            setTopRestaurants(filteredList);
          console.log("Top Rated");
        }}>
        Top Rated</button>

      </div>
<div className="restaurant-container">
  {topRestaurants.map((restaurant) => (
    <RestaurantCard
      key={restaurant.info.id}
      restname={restaurant}
    />
  ))}
</div>

    </div>
  );
};

export default Body;
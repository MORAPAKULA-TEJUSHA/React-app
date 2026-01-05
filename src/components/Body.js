import RestaurantCard from "./RestaurantCard";
import restaurantList from "../utils/mockData.js";

const Body = () => {
  return (
    <div className="body">
      <div className="search-bar">search</div>
<div className="restaurant-container">
  {restaurantList.map((restaurant) => (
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
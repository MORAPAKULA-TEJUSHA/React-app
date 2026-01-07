import RestaurantCard from "./RestaurantCard";
import restaurantList from "../utils/mockData.js";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer.js";

const Body = () => {
  const [topRestaurants, setTopRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  useEffect(() => {
    console.log("useEffect called");
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://proxy.corsfix.com/?https://mocki.io/v1/f77a893d-bc86-44ce-bb92-d478b97e7eaf"
    );

    const json = await data.json();
    console.log(json, "json data");

    //optional chaining

    const restaurants =
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;

    console.log(restaurants, "restaurants");

    setTopRestaurants(restaurants);
    setFilteredRestaurants(restaurants);
  };

  //conditional rendering
  //     if(topRestaurants.length === 0){

  //         return <Shimmer/>
  //     };

  return topRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
            <input type ="Enter Restaurant Name"  value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
            <button className="search-btn" onClick={() => {

                console.log(searchText)
                const filteredRestaurants = topRestaurants.filter((restaurant) => restaurant.info.name.toLowerCase().includes(searchText.toLowerCase())); 

                setFilteredRestaurants(filteredRestaurants);
            }}>Search</button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = topRestaurants.filter(
              (restaurant) => restaurant.info.avgRating > 4.5
            );
            setTopRestaurants(filteredList);
            console.log("Top Rated");
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      <div className="restaurant-container">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} restname={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;

import { SWIGGY_CARD_URL } from "../utils/constants.js";

const RestaurantCard = (props) => {
  const { restname } = props;

  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla } =
    restname?.info;
  return (
    <div className="restaurant-card">
      <img className="rest-imglogo" src={SWIGGY_CARD_URL + cloudinaryImageId} />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{costForTwo}</h4>
      <h4>{sla.deliveryTime} mins</h4>
    </div>
  );
};

export default RestaurantCard;

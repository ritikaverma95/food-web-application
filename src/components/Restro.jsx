import { useNavigate } from "react-router-dom";

const Restro = ({ restData }) => {
  const navigate = useNavigate();
  const info = restData?.info;

  if (!info) return null;

  const { name, avgRating, cuisines, costForTwo, sla, cloudinaryImageId, id } = info;
  const deliveryTime = sla?.deliveryTime ?? "N/A";

  let imageUrl = cloudinaryImageId
    ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/${cloudinaryImageId}`
    : "https://via.placeholder.com/264x288?text=No+Image";

  const handleClick = () => {
    // Navigate to the menu page with restaurant ID
    navigate(`/restaurant/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="w-[200px] h-[383px] border border-black bg-[#bcbcbc] rounded-[6px]
             overflow-hidden
             flex flex-col
             transition-transform transition-shadow duration-300 ease-in-out
             cursor-pointer
             m-[10px] ml-[35px]
             shadow-md hover:shadow-xl hover:scale-[1.03]"
    >
      <img alt="res-logo" src={imageUrl} className="res-image" />

      <div className="flex-grow flex flex-col justify-evenly pt-2">
        <h3 className="text-base font-bold my-[2px]">{name}</h3>
        <h4 className="text-[13px] text-black underline my-[2px] whitespace-nowrap overflow-hidden text-ellipsis">
          {cuisines?.join(", ")}
        </h4>
        <h4 className="text-[13px] font-bold my-[1px]">⭐ {avgRating}</h4>
        <h4 className="text-[13px] font-bold my-[1px]">{costForTwo || "N/A"}</h4>
        <h4 className="text-[13px] font-bold my-[1px]">
          {deliveryTime !== "N/A" ? `${deliveryTime} mins` : "Delivery time N/A"}
        </h4>
      </div>
    </div>
  );
};

export default Restro;

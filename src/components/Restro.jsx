import { useNavigate } from "react-router-dom";

const Restro = ({ restData }) => {
  const navigate = useNavigate();
  if (!restData?.info) return null;

  const info = restData.info;

  const {
    id,
    name,
    avgRating,
    cuisines,
    costForTwo,
    sla,
    cloudinaryImageId,
  } = info;

  const deliveryTime = sla?.deliveryTime || "N/A";

  const imageUrl =
    cloudinaryImageId ||
    "https://via.placeholder.com/264x288?text=No+Image";

  const handleClick = () => {
    if (id) navigate(`/restaurant/${id}`);
  };

  return (
    <div
      className="w-[200px] h-[383px] border bg-[#bcbcbc] rounded-[6px] overflow-hidden flex flex-col
                 transition-transform transition-shadow duration-300 ease-in-out cursor-pointer m-[10px]
                 shadow-md hover:shadow-xl hover:scale-[1.03]"
      onClick={handleClick}
    >
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-48 object-cover"
      />
      <div className="flex-grow flex flex-col justify-evenly pt-2 px-2">
        <h3 className="text-base font-bold">{name}</h3>
        <h4 className="text-[13px] text-black underline whitespace-nowrap overflow-hidden text-ellipsis">
          {cuisines?.join(", ")}
        </h4>
        <h4 className="text-[13px] font-bold">⭐ {avgRating}</h4>
        <h4 className="text-[13px] font-bold">{costForTwo || "N/A"}</h4>
        <h4 className="text-[13px] font-bold">{deliveryTime}</h4>
      </div>
    </div>
  );
};

export default Restro;

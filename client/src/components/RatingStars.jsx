import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const RatingStars = ({ rating = 0, size = "text-base" }) => {
  const stars = Array.from({ length: 5 }, (_, index) => {
    const value = index + 1;
    if (rating >= value) return <FaStar key={value} />;
    if (rating >= value - 0.5) return <FaStarHalfAlt key={value} />;
    return <FaRegStar key={value} />;
  });

  return <span className={`inline-flex items-center gap-1 text-[#f2b705] ${size}`}>{stars}</span>;
};

export default RatingStars;

import { FaThumbsUp } from "react-icons/fa";
import RatingStars from "./RatingStars";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(new Date(date))
    .replace(/\//g, "-")
    .replace(",", "");

const avatarColors = ["bg-[#beb9b2]", "bg-[#9a0030]", "bg-[#b8b8b8]", "bg-[#6a5dd3]", "bg-[#16847c]"];

const ReviewCard = ({ review, onLike }) => (
  <article className="grid gap-4 py-6 sm:grid-cols-[50px_1fr_130px]">
    <div
      className={`grid h-[50px] w-[50px] place-items-center rounded-full ${
        avatarColors[review.fullName.length % avatarColors.length]
      } text-lg font-semibold text-white`}
    >
      {review.fullName.charAt(0).toUpperCase()}
    </div>

    <div className="min-w-0">
      <div className="mb-2 flex sm:hidden">
        <RatingStars rating={review.rating} size="text-base" />
      </div>
      <h3 className="text-xl font-semibold text-black">{review.fullName}</h3>
      <p className="mt-1 text-sm text-[#8b8b8b]">{formatDate(review.createdAt)}</p>
      <p className="mt-4 leading-6 text-[#4f4f4f]">
        {review.subject ? `${review.subject}. ` : ""}
        {review.reviewText}
      </p>
      <button
        type="button"
        onClick={() => onLike(review._id)}
        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#777] transition hover:text-[#8d00ee]"
      >
        <FaThumbsUp />
        {review.likes} Likes
      </button>
    </div>

    <div className="hidden pt-2 sm:block">
      <RatingStars rating={review.rating} size="text-lg" />
    </div>
  </article>
);

export default ReviewCard;

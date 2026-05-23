import { FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

const palette = ["bg-[#0b0f31]", "bg-[#1c8500]", "bg-[#ff7900]", "bg-[#531edb]", "bg-[#00848f]"];

const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
        .format(new Date(date))
        .replace(/\//g, "-")
    : "N/A";

const CompanyLogo = ({ company, index }) => {
  if (company.logo) {
    return <img src={company.logo} alt={company.name} className="h-full w-full rounded object-cover" />;
  }

  const initials = company.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className={`grid h-full w-full place-items-center rounded ${palette[index % palette.length]} text-3xl font-black text-white`}>
      {initials || "RR"}
    </div>
  );
};

const CompanyCard = ({ company, index = 0 }) => (
  <article className="soft-shadow grid gap-5 rounded-lg bg-white p-5 md:grid-cols-[104px_1fr_170px] md:items-center">
    <div className="h-24 w-24 overflow-hidden rounded">
      <CompanyLogo company={company} index={index} />
    </div>

    <div className="min-w-0">
      <h2 className="truncate text-xl font-semibold text-black md:text-[21px]">{company.name}</h2>
      <p className="mt-2 flex items-start gap-1 text-sm text-[#808080]">
        <FaMapMarkerAlt className="mt-1 shrink-0 text-xs" />
        <span>{company.location}, {company.city}</span>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="font-bold text-black">{Number(company.averageRating || 0).toFixed(1)}</span>
        <RatingStars rating={company.averageRating || 0} />
        <span className="font-semibold text-black">{company.reviewCount || 0} Reviews</span>
      </div>
    </div>

    <div className="flex flex-col gap-9 md:items-end">
      <span className="text-xs text-[#777]">Founded on {formatDate(company.foundedOn)}</span>
      <Link
        to={`/company/${company._id}`}
        className="inline-flex h-9 items-center justify-center rounded bg-[#2e2e2e] px-6 font-medium text-white transition hover:bg-black"
      >
        Detail Review
      </Link>
    </div>
  </article>
);

export default CompanyCard;

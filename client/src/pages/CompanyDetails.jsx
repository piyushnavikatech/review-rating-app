import { useEffect, useMemo, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useParams } from "react-router-dom";
import AddReviewModal from "../components/AddReviewModal";
import RatingStars from "../components/RatingStars";
import ReviewCard from "../components/ReviewCard";
import { companyApi, reviewApi } from "../services/api";

const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
        .format(new Date(date))
        .replace(/\//g, "-")
    : "N/A";

const CompanyDetails = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [sort, setSort] = useState("latest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const refreshCompany = async () => {
    const { data } = await companyApi.getById(id);
    setCompany(data);
  };

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const [companyResponse, reviewResponse] = await Promise.all([
          companyApi.getById(id),
          reviewApi.getByCompany(id, { sort }),
        ]);
        setCompany(companyResponse.data);
        setReviews(reviewResponse.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load company details");
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id, sort]);

  const sortedReviews = useMemo(() => {
    const list = [...reviews];
    if (sort === "highest") return list.sort((a, b) => b.rating - a.rating);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [reviews, sort]);

  const handleReviewAdded = async (review) => {
    setReviews((current) => [review, ...current]);
    await refreshCompany();
  };

  const handleLike = async (reviewId) => {
    const { data } = await reviewApi.like(reviewId);
    setReviews((current) => current.map((review) => (review._id === reviewId ? data : review)));
  };

  if (loading) {
    return <main className="mx-auto max-w-[1100px] px-5 py-10 text-gray-500">Loading details...</main>;
  }

  if (error || !company) {
    return <main className="mx-auto max-w-[1100px] px-5 py-10 text-red-600">{error || "Company not found"}</main>;
  }

  return (
    <main className="mx-auto max-w-[1040px] px-5 py-4">
      <section className="soft-shadow min-h-[calc(100vh-88px)] rounded-lg bg-white px-4 pb-14 pt-5 sm:px-5">
        <div className="grid gap-5 border-b border-gray-200 pb-6 md:grid-cols-[103px_1fr_160px] md:items-center">
          <div className="grid h-[97px] w-[103px] place-items-center overflow-hidden rounded bg-[#0b0f31] text-4xl font-black text-white">
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
            ) : (
              company.name.charAt(0)
            )}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-black sm:text-[21px]">{company.name}</h1>
            <p className="mt-2 flex items-start gap-2 text-sm text-[#808080]">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-sm" />
              {company.location}, {company.city}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-bold text-black">{Number(company.averageRating || 0).toFixed(1)}</span>
              <RatingStars rating={company.averageRating || 0} />
              <span className="font-semibold text-black">{company.reviewCount || 0} Reviews</span>
            </div>
          </div>
          <div className="flex flex-col gap-9 text-sm text-gray-500 md:items-end md:text-right">
            <p className="text-xs">Founded on {formatDate(company.foundedOn)}</p>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="gradient-button h-9 rounded px-6 font-semibold text-white"
            >
              + Add Review
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#999]">Result Found: {sortedReviews.length}</p>
          <label className="block text-sm text-[#444]">
            Sort Reviews
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-2 h-[38px] rounded border border-gray-300 bg-white px-3 text-[15px] font-medium text-black outline-none focus:border-[#8d00ee]"
            >
              <option value="latest">Latest</option>
              <option value="highest">Highest Rating</option>
            </select>
          </label>
        </div>

        <div className="mt-3">
          {sortedReviews.map((review) => (
            <ReviewCard key={review._id} review={review} onLike={handleLike} />
          ))}

          {sortedReviews.length === 0 && (
            <p className="rounded bg-gray-50 p-5 text-gray-500">No reviews yet. Be the first to add one.</p>
          )}
        </div>
      </section>

      {isReviewModalOpen && (
        <AddReviewModal
          companyId={company._id}
          onClose={() => setIsReviewModalOpen(false)}
          onReviewAdded={handleReviewAdded}
        />
      )}
    </main>
  );
};

export default CompanyDetails;

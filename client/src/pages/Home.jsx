import { useEffect, useMemo, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import AddCompanyModal from "../components/AddCompanyModal";
import CompanyCard from "../components/CompanyCard";
import { companyApi } from "../services/api";

const Home = () => {
  const [searchParams] = useSearchParams();
  const [companies, setCompanies] = useState([]);
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("name");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const search = searchParams.get("search") || "";

  useEffect(() => {
    const loadCompanies = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await companyApi.getAll({
          search,
          sort,
          city: city ? city.split(",")[0] : "",
        });
        setCompanies(data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load companies");
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, [search, sort, city]);

  const visibleCompanies = useMemo(() => {
    if (sort === "name") {
      return [...companies].sort((a, b) => a.name.localeCompare(b.name));
    }
    return companies;
  }, [companies, sort]);

  const handleCompanyAdded = (company) => {
    setCompanies((current) => [company, ...current]);
  };

  return (
    <main className="mx-auto max-w-[1100px] px-5 py-10">
      <section className="border-b border-gray-200 pb-7">
        <div className="grid gap-5 md:grid-cols-[minmax(280px,402px)_auto_1fr_150px] md:items-end">
          <label className="block text-sm text-[#444]">
            Select City
            <span className="relative mt-2 block">
              <input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="h-[38px] w-full rounded border border-gray-300 px-4 pr-10 text-[15px] text-black outline-none focus:border-[#8d00ee]"
              />
              <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8d00ee]" />
            </span>
          </label>

          <button
            type="button"
            className="gradient-button h-[37px] rounded px-7 font-semibold text-white"
          >
            Find Company
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="gradient-button h-[37px] justify-self-start rounded px-5 font-semibold text-white md:justify-self-center"
          >
            + Add Company
          </button>

          <label className="block text-sm text-[#444]">
            Sort:
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-2 h-[38px] w-full rounded border border-gray-300 bg-white px-3 text-[15px] font-medium text-black outline-none focus:border-[#8d00ee]"
            >
              <option value="name">Name</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>
        </div>
      </section>

      <section className="pt-20">
        <p className="mb-2 text-sm text-[#999]">Result Found: {visibleCompanies.length}</p>

        {loading && <p className="rounded bg-gray-50 p-5 text-gray-500">Loading companies...</p>}
        {error && <p className="rounded bg-red-50 p-5 text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="space-y-6">
            {visibleCompanies.map((company, index) => (
              <CompanyCard key={company._id} company={company} index={index} />
            ))}

            {visibleCompanies.length === 0 && (
              <p className="rounded bg-gray-50 p-5 text-gray-500">No companies found.</p>
            )}
          </div>
        )}
      </section>

      {isModalOpen && (
        <AddCompanyModal onClose={() => setIsModalOpen(false)} onCompanyAdded={handleCompanyAdded} />
      )}
    </main>
  );
};

export default Home;

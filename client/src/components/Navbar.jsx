import { FaSearch, FaStar } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search").trim();
    navigate(value ? `/?search=${encodeURIComponent(value)}` : "/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/95 shadow-[0_7px_18px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#7512d7] text-white">
            <FaStar className="text-lg" />
          </span>
          <span className="text-2xl font-medium tracking-[0] text-[#4a4a4a]">
            Review<span className="text-[#7a10dd]">&</span><strong className="font-black text-black">RATE</strong>
          </span>
        </Link>

        <form onSubmit={handleSearch} className="relative w-full md:max-w-[375px]">
          <input
            name="search"
            placeholder="Search..."
            className="h-10 w-full rounded border border-gray-300 px-4 pr-11 text-sm outline-none transition focus:border-[#8910e4] focus:ring-2 focus:ring-purple-100"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8d00ee]"
            aria-label="Search companies"
          >
            <FaSearch />
          </button>
        </form>

        <nav className="flex items-center gap-9 text-base text-black">
          <a href="#signup" className="hover:text-[#7a10dd]">SignUp</a>
          <a href="#login" className="hover:text-[#7a10dd]">Login</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

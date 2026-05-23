const Company = require("../models/Company");
const Review = require("../models/Review");

const companyWithStats = async (company) => {
  const stats = await Review.aggregate([
    { $match: { companyId: company._id } },
    {
      $group: {
        _id: "$companyId",
        averageRating: { $avg: "$rating" },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  const ratingStats = stats[0] || { averageRating: 0, reviewCount: 0 };

  return {
    ...company.toObject(),
    averageRating: Number(ratingStats.averageRating.toFixed(1)),
    reviewCount: ratingStats.reviewCount,
  };
};

const createCompany = async (req, res, next) => {
  try {
    const { name, location, city, foundedOn, logo } = req.body;
    const company = await Company.create({ name, location, city, foundedOn, logo });
    res.status(201).json(await companyWithStats(company));
  } catch (error) {
    next(error);
  }
};

const getCompanies = async (req, res, next) => {
  try {
    const { search = "", city = "", sort = "name" } = req.query;
    const query = {};

    if (search) query.name = { $regex: search, $options: "i" };
    if (city) query.city = { $regex: `^${city}$`, $options: "i" };

    const sortMap = {
      name: { name: 1 },
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
    };

    const companies = await Company.find(query).sort(sortMap[sort] || sortMap.name);
    const companiesWithStats = await Promise.all(companies.map(companyWithStats));

    res.json(companiesWithStats);
  } catch (error) {
    next(error);
  }
};

const getCompanyById = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(await companyWithStats(company));
  } catch (error) {
    next(error);
  }
};

module.exports = { createCompany, getCompanies, getCompanyById };

# Review & Rate

Complete MERN stack company review app built with React + Vite, TailwindCSS, Node.js, Express, MongoDB, and Mongoose.

## Project Structure

```text
review-rating-app/
  client/
    src/components/
    src/layouts/
    src/pages/
    src/services/
  server/
    config/
    controllers/
    models/
    routes/
```

## Run Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Set `MONGO_URI` in `server/.env`. The backend runs on `http://localhost:5000`.

## Run Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The frontend runs on the Vite URL shown in the terminal, usually `http://localhost:5173`.

## MongoDB Atlas Setup

Create a free MongoDB Atlas cluster, add a database user, allow your IP address in Network Access, then copy the connection string from Atlas. Replace `<username>`, `<password>`, and cluster host in `server/.env`:

```env
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/review-rate
PORT=5000
```

## Feature Map

- Company model: `server/models/Company.js`
- Review model: `server/models/Review.js`
- Company APIs: `server/controllers/companyController.js`, `server/routes/companyRoutes.js`
- Review APIs and like button API: `server/controllers/reviewController.js`, `server/routes/reviewRoutes.js`
- MongoDB connection: `server/config/db.js`
- Axios services: `client/src/services/api.js`
- Navbar/search: `client/src/components/Navbar.jsx`
- Company listing/search/city/sort/add company: `client/src/pages/Home.jsx`
- Company cards and dynamic average rating: `client/src/components/CompanyCard.jsx`
- Add Company modal: `client/src/components/AddCompanyModal.jsx`
- Details page/reviews/review sorting: `client/src/pages/CompanyDetails.jsx`
- Add Review modal: `client/src/components/AddReviewModal.jsx`
- Review like button: `client/src/components/ReviewCard.jsx`

import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import CompanyDetails from "./pages/CompanyDetails";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/company/:id" element={<CompanyDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

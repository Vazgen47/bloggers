import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Nominees from "./components/Nominees";
import Footer from "./components/Footer";

import Vote from "./pages/Vote";
import CategoryPage from "./pages/CategoryPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories />
              <Nominees />
            </>
          }
        />

        {/* Vote page */}
        <Route path="/vote" element={<Vote />} />

        {/* CATEGORY (dynamic) */}
        <Route path="/category/:slug" element={<CategoryPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
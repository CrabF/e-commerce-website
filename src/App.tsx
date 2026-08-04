import { Route, Routes, BrowserRouter } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { Headphones } from "./pages/Headphones";
import { Speakers } from "./pages/Speakers";
import { Earphones } from "./pages/Earphones";
import { NotFound } from "./pages/NotFound";
import { ProductDetails } from "./pages/ProductDetails";
import { ScrollToTop } from "./components/ScrollToTop";

export const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={"/"} element={<HomePage />} />
        <Route path={"/headphones"} element={<Headphones />} />
        <Route path={"/speakers"} element={<Speakers />} />
        <Route path={"/earphones"} element={<Earphones />} />
        <Route path={"/product/:slug"} element={<ProductDetails />} />
        <Route path={"*"} element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

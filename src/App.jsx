import Navbar from "./Components/Navbar/Navbar";
import { useState } from "react";
import "./App.css";
import ProductSection from "./Components/ProductSections/ProductSection";
import products from "./Data/Product";
import Toast from "./Toast/Toast";
import Cart from "./Components/Cart/Cart";
import ProductsContext from "./Contexts/ProductsContext";

export default function App() {
  const [allProducts] = useState(products);
  const [userCart, setUserCart] = useState([]);
  const [isShowToast, setIsShowToast] = useState(false);
  const [isShowCart, setIsShowCart] = useState(false);

  return (
    <div>
      <ProductsContext.Provider value={
        {
          allProducts,
          userCart,
          setUserCart,
          isShowToast,
          setIsShowToast,
          isShowCart,
          setIsShowCart,
        }
      }>
        <Navbar />

        <main className="pb-5">
          <div className="container">
            <h1 className="text-center main-title mt-5">محصولات</h1>
            
              <ProductSection />
            
          </div>
        </main>
        <Toast />
        <Cart />
      </ProductsContext.Provider>
    </div>
  );
}

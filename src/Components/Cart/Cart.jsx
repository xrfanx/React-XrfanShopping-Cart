import { AiOutlineClose } from "react-icons/ai";
import "./Cart.css";
import { BsBag } from "react-icons/bs";
import ProductsContext from "../../Contexts/ProductsContext";
import { useContext } from "react";

export default function Cart() {

  const contextData = useContext(ProductsContext);

  return (
    <aside className={`${contextData.isShowCart ? 'active' : ''} bag-sidebar`}>
      {/* bag-sidebar active */}
      <h3 className="bag-title">
        <span>
          <BsBag className="bag-icon"/>
          سبد خرید
        </span>
        <span>
          <AiOutlineClose className="close-icon" onClick={() => {
            contextData.setIsShowCart(false)
          }}/>
        </span>
      </h3>

      <div className="row bag-wrapper margin0">
        {
          contextData.userCart.map((product) => (
            <div className="col-12 mt-5" key={product.id}>
          <div className="card py-3 px-3 d-flex flex-column justify-content-center align-items-center">
            <img
              src={product.image}
              alt="product Image"
              className="cart-img-top w-75 "
            />
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <p className="card-text">{product.title}</p>
              <p className="price">${product.price}</p>
              <br />
              <a href="#" className="btn btn-danger w-100">
                خرید
              </a>
              <a href="#" className="btn btn-outline-dark mt-3 text-capitalize">
                اطلاعات بیشتر
              </a>
              <p className="number">تعداد : {product.count}</p>
            </div>
          </div>
        </div>
          ))
        }
      </div>
    </aside>
  );
}

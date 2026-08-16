import { BsBag } from "react-icons/bs";
import './Navbar.css'
import ProductsContext from "../../Contexts/ProductsContext";
import { useContext } from "react";


export default function Navbar() {

    const contextData = useContext(ProductsContext);

  return (
    <nav className="navbar navbar-expand-sm py-3 d-flex">
        <div className="container">
            <a className="navbar-brand" href="#">
                Xrfan
            </a>

            <ul className="navbar-nav me-auto ms-3">
                <li className="nav-item">
                    <a className="nav-link" href="#">
                        خانه
                    </a>
                </li>
            </ul>

            <div className="bag-box">
                <a href="#" className="bag">
                    <BsBag className="text-white" onClick={() => {
                        contextData.setIsShowCart(true)
                    }}/>
                    <span className="bag-product-item">{contextData.userCart.reduce((total, product) => total + product.count, 0)}</span>
                </a>
            </div>
        </div>
    </nav>
  )
}

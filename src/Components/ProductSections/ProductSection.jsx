import "./ProductSection.css";
import ProductsContext from "../../Contexts/ProductsContext";
import { useContext } from "react";

export default function ProductSection() {
  const contextData = useContext(ProductsContext);

  return (
    <>
      {contextData.allProducts.map((productSection) => (
        <div className="row justify-content-center mt-5">
          <h3 className="text-center text-black">{productSection.title}</h3>

          {productSection.infos.map((product) => (
            <div className="col-xl-3 col-lg-4 col-md-5 col-sm-10 mt-5">
              <div className="card py-3 px-3">
                <div className="col-12 text-center border-radius-20">
                  <img
                    src={product.img}
                    alt="Product Iamge"
                    className="card-img-top w-75 product-image"
                  />
                  
                  <div className="card-body text-center">
                    <h5 className="card-text  ">{product.title}</h5>
                    <p className="price">${product.price}</p>
                    <br />
                    <a
                      href="javascript:void(0)"
                      className="btn btn-danger"
                      onClick={() => {
                        contextData.setIsShowToast(true);

                        setTimeout(() => {
                          contextData.setIsShowToast(false);
                        }, 3000);

                        let isInUserCart = contextData.userCart.some(
                          (bagProduct) => bagProduct.title === product.title,
                        );

                        if (!isInUserCart) {
                          let newUserCartProduct = {
                            id: contextData.userCart.length + 1,
                            title: product.title,
                            price: product.price,
                            image: product.img,
                            count: 1,
                          };

                          contextData.setUserCart((prevProducts) => [
                            ...prevProducts,
                            newUserCartProduct,
                          ]);
                        } else {
                          let userCart = [...contextData.userCart];
                          userCart.some(bagProduct => {
                            if (bagProduct.title === product.title) {
                              bagProduct.count++;
                              return true;
                            }
                          });

                          contextData.setUserCart(userCart);
                        }
                      }}
                    >
                      اضافه کردن به سبد خرید
                    </a>
                    <a
                      href="#"
                      className="btn btn-outline-dark mt-3 text-capitalize"
                    >
                      مشاهده جزئیات
                    </a>
                    <p className="number">موجودی : {product.count}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

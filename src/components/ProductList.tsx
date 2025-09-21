import type { Product } from "../interface/interface";
import { useDispatch, useSelector } from "react-redux";

export default function ProductList() {
  const product: Product[] = useSelector((data: any) => data.cart.products);
  const notication = useSelector((noti: any) => {
    return noti.noca;
  });
  console.log(product);

  const dispatch = useDispatch();

  const handleAdd = (item: Product) => {
    dispatch({ type: "ADD_TO_CART", payload: item });
    dispatch({ type: "nocaADD" });
  };
  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-primary">
          <div className="panel-heading">
            <h1 className="panel-title">List Products</h1>
          </div>
          <div className="panel-body" id="list-product">
            {product.map((item: Product) => {
              return (
                <div key={item.id}>
                  <div className="media product">
                    <div className="media-left">
                      <a href="#">
                        <img
                          className="media-object"
                          src={item.image}
                          alt="pizza"
                        />
                      </a>
                    </div>
                    <div className="media-body">
                      <h4 className="media-heading">{item.title}</h4>
                      <p>{item.content}</p>
                      {item.quantity === 0 ? (
                        <span className="price">{item.price} USD</span>
                      ) : (
                        <>
                          <>
                            <input
                              name="quantity-product-1"
                              type="number"
                              defaultValue={4}
                              max={item.quantity}
                              min={1}
                            />
                            <a
                              data-product={item.id}
                              className="price"
                              onClick={() => handleAdd(item)}
                            >
                              {item.price} USD{" "}
                            </a>
                          </>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
import { useDispatch, useSelector } from "react-redux";
import type { Product } from "../interface/interface";

export default function ShoppingCart() {
  const carts = useSelector((data: any) => data.cart.cart);
  const notication = useSelector((noti: any) => {
    return noti.noca;
  });

  const dispath = useDispatch();
  const handleIncrement = (item: Product) => {
    dispath({ type: "INCREMENT", payload: item });
  };
  const handleGiam = (item: Product) => {
    dispath({ type: "DECREMENT", payload: item });
  };
  const handleDelete = (item: Product) => {
    dispath({ type: "DELETE", payload: item });
    dispath({ type: "nocaDELETE" });
  };

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-danger">
          <div className="panel-heading">
            <h1 className="panel-title">Your Cart</h1>
          </div>
          <div className="panel-body">
            <table className="table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="my-cart-body">
                {/* Dữ liệu được render */}
                {carts.length > 0 ? (
                  carts.map((item: Product) => {
                    return (
                      <tr key={item.id}>
                        <th scope="row">{item.id}</th>
                        <td>{item.title}</td>
                        <td>{item.price} USD</td>
                        <td>
                          <button
                            className="btn"
                            onClick={() => handleGiam(item)}
                          >
                            -
                          </button>
                          {item.quantity}
                          <button
                            className="btn"
                            onClick={() => handleIncrement(item)}
                          >
                            +
                          </button>
                        </td>
                        <td>
                          <button
                            className="label label-info update-cart-item"
                            data-product=""
                          >
                            Update
                          </button>
                          <button
                            className="label label-danger delete-cart-item"
                            data-product=""
                            onClick={() => handleDelete(item)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td>
                      <h2>Giỏ hàng trống</h2>
                    </td>
                  </tr>
                )}
              </tbody>

              <tfoot id="my-cart-footer">
                {carts.length > 0 ? (
                  <tr>
                    <td colSpan={4}>
                      There are <b>{carts.length}</b> items in your shopping
                      cart.
                    </td>
                    <td colSpan={2} className="total-price text-left">
                      {carts.reduce((acc: any, item: any) => {
                        return acc + item.price * item.quantity;
                      }, 0)}{" "}
                      USD
                    </td>
                  </tr>
                ) : (
                  ""
                )}
              </tfoot>
            </table>
          </div>
        </div>
        {notication.noca !== "" ? (
          notication.noca.includes("Thêm vào giỏ hàng thành công") ? (
            <div
              className="alert alert-success"
              role="alert"
              id="mnotification"
            >
              {notication.noca}
            </div>
          ) : (
            <div className="alert alert-danger" role="alert" id="mnotification">
              {notication.noca}
            </div>
          )
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
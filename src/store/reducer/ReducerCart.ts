import type { Action } from "../../interface/interface"

const initialState = {
    cart: JSON.parse(localStorage.getItem("cart") || "[]"),
    products: [
        {
            id: 1,
            title: "Pizza",
            image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS39tRNC54PPSiH_MpCi33ARbzcqCEw_m0XEvHsCcpmH-acJeuT",
            content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
            price: 30,
            quantity: 0,
        },
        {
            id: 2,
            title: "Hamburger",
            image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS39tRNC54PPSiH_MpCi33ARbzcqCEw_m0XEvHsCcpmH-acJeuT",
            content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
            price: 15,
            quantity: 6,
        },
        {
            id: 3,
            title: "Bread",
            image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS39tRNC54PPSiH_MpCi33ARbzcqCEw_m0XEvHsCcpmH-acJeuT",
            content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
            price: 20,
            quantity: 7,
        },
        {
            id: 4,
            title: "Cake",
            image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS39tRNC54PPSiH_MpCi33ARbzcqCEw_m0XEvHsCcpmH-acJeuT",
            content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
            price: 10,
            quantity: 8,
        },
    ],
    message: "",
};

export default function cartReducer(state = initialState, action: Action) {
    switch (action.type) {
        case "ADD_TO_CART": {
            console.log(action);

            const product = action.payload;
            const existing = state.cart.find((p: any) => p.id === product.id);

            if (existing) {
                if (existing.quantity + 1 > product.stock) {
                    return {
                        ...state,
                        message: "Số lượng sản phẩm vượt quá số lượng trong kho",
                    };
                }
                const updatedCart = state.cart.map((p: any) =>
                    p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
                );
                localStorage.setItem("cart", JSON.stringify(updatedCart));
                return { ...state, cart: updatedCart, message: "Thêm vào giỏ hàng thành công" };
            } else {
                if (product.stock < 1) {
                    return {
                        ...state,
                        message: "Sản phẩm đã hết hàng",
                    };
                }
                const newItem = { ...product, quantity: 1 };
                const updatedCart = [...state.cart, newItem];
                localStorage.setItem("cart", JSON.stringify(updatedCart));
                return { ...state, cart: updatedCart, message: "Thêm vào giỏ hàng thành công" };
            }
        }

        case "INCREMENT": {
            const item = action.payload;
            const updatedCart = state.cart.map((p: any) => {
                if (p.id === item.id) {
                    if (p.quantity + 1 > p.stock) {
                        return p;
                    }
                    return { ...p, quantity: p.quantity + 1 };
                }
                return p;
            });
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            return { ...state, cart: updatedCart };
        }

        case "DECREMENT": {
            const item = action.payload;
            const updatedCart = state.cart.map((p: any) =>
                p.id === item.id && p.quantity > 1
                    ? { ...p, quantity: p.quantity - 1 }
                    : p
            );
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            return { ...state, cart: updatedCart };
        }

        case "DELETE": {
            const item = action.payload;
            const updatedCart = state.cart.filter((p: any) => p.id !== item.id);
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            return { ...state, cart: updatedCart };
        }

        default:
            return state;
    }
}
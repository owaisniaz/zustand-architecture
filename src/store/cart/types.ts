import type { CartProduct, Product } from "../../types/product"

export type CartState = {
    products: CartProduct[];
    total: number;
}
export type CartActions = {
    addProduct: (product: Product) => void;
    removeProduct: (produstId: string) => void;
    incQty: (productId: string) => void;
    decQty: (productId: string) => void;
    getProductById: (product: string) => CartProduct | undefined;
    setTotal:(total:number)=>void;
    reset:()=>void
}

export type CartSlice = CartState & CartActions
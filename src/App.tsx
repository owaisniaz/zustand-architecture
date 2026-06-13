import { Button } from "./components/ui/button";
import { PRODUCTS_DATA } from "./data/DUMMY_DATA";
import { useStore } from "./store/store";
import {
  Card,
  CardHeader,
  CardFooter,
  CardContent,
} from "./components/ui/card";
import { ChangeQtyButton } from "./components/common/change-qty-btn";
import Cart from "./components/common/cart";
import User from "./components/common/user";
const App = () => {
  const addProduct = useStore((state) => state.addProduct);
  const cartProducts = useStore((state) => state.products);
  return (
    <main className="space-y-2 dark h-screen bg-background max-w-sm mx-auto mt-2 p-2 overflow-y-scroll">
      <div className="flex justify-between">
        <User />
        <Cart />
      </div>
      <h1 className="text-2xl text-white">Products:</h1>
      <div className="space-y-2">
        {PRODUCTS_DATA.map((product) => (
          <Card key={product.id}>
            <CardHeader>{product.title}</CardHeader>
            <CardContent>{product.price}</CardContent>
            <CardFooter>
              {cartProducts.find((item) => item.id === product.id) ? (
                <ChangeQtyButton productId={product.id} />
              ) : (
                <Button variant={"default"} onClick={() => addProduct(product)}>
                  Add Product
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
};
export default App;

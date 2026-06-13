import { CircleX, ShoppingCart, Trash2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { useStore } from "../../store/store";
import { useShallow } from "zustand/shallow";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ChangeQtyButton } from "./change-qty-btn";

const Cart = () => {
  const { reset, products, removeProduct } = useStore(
    useShallow((state) => ({
      reset: state.reset,
      products: state.products,
      removeProduct: state.removeProduct,
    })),
  );
  return (
    <Popover>
      <PopoverTrigger>
        <ShoppingCart color="white" />
      </PopoverTrigger>
      <PopoverContent className="overflow-y-scroll space-y-2 w-96 dark">
        <div className="flex gap-2 text-lg items-center">
          <h1>Cart:</h1>
          <Button onClick={reset} variant={"destructive"} size={"icon"}>
            <CircleX />
          </Button>
        </div>
        <div className="space-y-2">
          {products.map((product) => (
            <Card className="flex flex-col" key={product.id}>
              <CardHeader className="flex flex-row items-center gap-2">
                <CardTitle>{product.title}</CardTitle>
                <Button onClick={() => removeProduct(product.id)}>
                  <Trash2 />
                </Button>
              </CardHeader>
              <CardContent>{product.price}</CardContent>
              <CardFooter>
                <ChangeQtyButton productId={product.id} />
              </CardFooter>
            </Card>
          ))}
        </div>
        <p>
          Total:{" "}
          {products.reduce((acc, item) => acc + item.price * item.qty, 0)}
        </p>
      </PopoverContent>
    </Popover>
  );
};

export default Cart;

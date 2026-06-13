import { useStore } from "../../store/store";
import { useShallow } from "zustand/shallow";
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";
;

type Props = { productId: string };

export const ChangeQtyButton = ({ productId }: Props) => {
  const { product, decQty, incQty,  } = useStore(
    useShallow((state) => ({
      product: state.products.find((product) => product.id === productId),
      decQty: state.decQty,
      incQty: state.incQty,
      setTotal: state.setTotal,
    })),
  );


  return (
    <>
      {product && (
        <div className="flex gap-2 items-center">
          <Button onClick={() => decQty(productId)}>
            <Minus />
          </Button>
          <p>{product.qty}</p>
          <Button onClick={() => incQty(productId)}>
            <Plus />
          </Button>
        </div>
      )}
    </>
  );
};

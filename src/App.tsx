import { create } from "zustand";
import { Button } from "./components/ui/button";
const useStore = create<{
  count: number;
  inc: () => void;
  dec: () => void;
}>((set) => ({
  count: 0,
  inc: () => set((state) => ({ count: state.count + 1 })),
  dec: () => set((state) => ({ count: state.count - 1 })),
}));
const App = () => {
  const store = useStore();

  return (
    <div className="flex">
      <Button onClick={store.inc}>Add</Button>
      <p>{store.count}</p>
      <Button onClick={store.dec}>Decrease</Button>
    </div>
  );
};

export default App;

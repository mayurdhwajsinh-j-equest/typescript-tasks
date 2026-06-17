import "./App.css";
import { ChaiCard } from "./components/ChaiCard";
import { ChaiList } from "./components/ChaiList";
import { Counter } from "./components/Counter";
import { OrderForm } from "./components/OrderForm";
import { Card } from "./components/Card";
import type { Chai } from "./types";

const menu: Chai[] = [
  { id: 1, name: "Masala", price: 25 },
  { id: 2, name: "Ginger", price: 50 },
  { id: 3, name: "Lemon", price: 60 },
];

function App() {
  return (
    <>
      <div>
        <ChaiCard name="Headphones" price={1000} />
        <ChaiCard name="iPhone" price={10000} />
      </div>
      <div>
        <Counter />
      </div>
      <div>
        <ChaiList items={menu} />
      </div>
      <div>
        <OrderForm
          onSubmit={(order) => {
            console.log("Placed", order.name, order.cups);
          }}
        />
      </div>
      <div>
        <Card title="Chai aur Typescript" footer={<button>Order now</button>} />
      </div>
    </>
  );
}

export default App;

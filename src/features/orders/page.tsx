import { OrderForm } from "./components/OrderForm";

export default function OrderPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Tạo Đơn Hàng</h1>
      <OrderForm />
    </div>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
// 📁 src/pages/PaymentPage.tsx
import { useEffect, useState } from "react";
import { getOrders } from "@/features/orders/services/order.service";
import {
  createPayment,
  getPayments,
} from "@/features/payments/services/payment.service";
import { Order } from "@/features/orders/types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function PaymentPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderId, setOrderId] = useState<string>("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [method, setMethod] = useState<"cash" | "card" | "e-wallet">("cash");
  const [payments, setPayments] = useState<any[]>([]);

  const fetchData = async () => {
    const [ordersRes, paymentsRes] = await Promise.all([
      getOrders(),
      getPayments(),
    ]);

    const unpaidOrders = ordersRes.filter(
      (o: any) =>
        o.status !== "paid" && (o.status === "done" || o.status === "served")
    );

    setOrders(unpaidOrders);
    setPayments(paymentsRes);

    if (orderId) {
      const matched = unpaidOrders.find((o: any) => o.id === orderId);
      setSelectedOrder(matched || null);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const matched = orders.find((o: any) => o.id === orderId);
    setSelectedOrder(matched || null);
  }, [orderId, orders]);

  const handlePayment = async () => {
    try {
      await createPayment({ order_id: orderId, method });
      alert("Thanh toán thành công");
      setOrderId("");
      setSelectedOrder(null);
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Thanh toán thất bại");
    }
  };

  const calculateTotal = (order: Order) => {
    return order.items.reduce(
      (sum, item) => sum + Number(item.price || 0) * item.quantity,
      0
    );
  };

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Quản lý Thanh Toán</h1>

      <Card>
        <CardContent className="space-y-4 p-4">
          <div>
            <Label>Chọn đơn hàng chưa thanh toán:</Label>
            <Select onValueChange={setOrderId} value={orderId}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn đơn hàng..." />
              </SelectTrigger>
              <SelectContent>
                {orders.map((order) => (
                  <SelectItem key={order.id} value={order.id}>
                    {order.table?.name || order.table_id} -{" "}
                    {order.id.slice(0, 6)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedOrder && (
            <div>
              <Label>Tổng tiền cần thanh toán:</Label>
              <p className="text-lg font-semibold text-green-600">
                💰 {calculateTotal(selectedOrder).toLocaleString()} đ
              </p>
            </div>
          )}

          <div>
            <Label>Phương thức thanh toán:</Label>
            <Select
              value={method}
              onValueChange={(val) => setMethod(val as any)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Tiền mặt</SelectItem>
                <SelectItem value="card">Thẻ</SelectItem>
                <SelectItem value="e-wallet">Ví điện tử</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handlePayment} disabled={!orderId}>
            Thanh Toán
          </Button>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-2">Lịch sử giao dịch</h2>
        <ul className="space-y-2">
          {payments.map((p) => (
            <li key={p.id} className="border p-2 rounded">
              🧾 Đơn: {p.order_id.slice(0, 6)} | {p.method.toUpperCase()} | 💰{" "}
              {p.amount}đ | 🕒 {new Date(p.paid_at).toLocaleString()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

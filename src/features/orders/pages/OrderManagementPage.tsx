// 📁 src/pages/OrderManagementPage.tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  getOrders,
  updateOrderStatus,
} from "@/features/orders/services/order.service";
import { Order } from "@/features/orders/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function OrderManagementPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<Order["status"] | "all">("all");

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res);
    } catch (err) {
      console.error("Lỗi khi load đơn hàng", err);
    }
  };

  const handleUpdateStatus = async (id: string, status: Order["status"]) => {
    await updateOrderStatus(id, status);
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  console.log(filteredOrders);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quản lý Đơn Hàng</h1>

      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as Order["status"] | "all")}
      >
        <TabsList className="mb-4">
          <TabsTrigger value="all">Tất cả</TabsTrigger>
          <TabsTrigger value="pending">Chờ xử lý</TabsTrigger>
          <TabsTrigger value="preparing">Đang nấu</TabsTrigger>
          <TabsTrigger value="done">Hoàn tất</TabsTrigger>
          {/* <TabsTrigger value="served">Đã phục vụ</TabsTrigger> */}
        </TabsList>

        <TabsContent value={activeTab}>
          <table className="w-full text-left border">
            <thead>
              <tr>
                <th className="p-2 border">Bàn</th>
                <th className="p-2 border">Món</th>
                <th className="p-2 border">Trạng thái</th>
                <th className="p-2 border">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border">
                  <td className="p-2">{order.table?.name || order.table_id}</td>
                  <td className="p-2">
                    <ul className="list-disc ml-4">
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.menu_item?.name || "Món ăn"} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-2 capitalize">{order.status}</td>
                  <td className="p-2 space-x-2">
                    {order.status === "pending" && (
                      <Button
                        onClick={() =>
                          handleUpdateStatus(order.id, "preparing")
                        }
                      >
                        Bắt đầu nấu
                      </Button>
                    )}
                    {order.status === "preparing" && (
                      <Button
                        onClick={() => handleUpdateStatus(order.id, "done")}
                      >
                        Hoàn tất
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TabsContent>
      </Tabs>
    </div>
  );
}

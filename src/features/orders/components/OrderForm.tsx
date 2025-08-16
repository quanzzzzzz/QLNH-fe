/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createOrder } from "../services/order.service";
import { CreateOrder } from "../types";

import { Select } from "@/components/ui/select";
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAvailableTables } from "../../reservations/services/table.service";
import { getMenuItems } from "../../reservations/services/menu.service";

interface MenuItem {
  id: string;
  name: string;
  price: number;
}

export function OrderForm() {
  const [form, setForm] = useState<CreateOrder>({
    table_id: "",
    items: [{ menu_item_id: "", quantity: 1 }],
  });

  const [tables, setTables] = useState<{ id: string; name: string }[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const refetchData = async () => {
    try {
      const tablesData = await getAvailableTables();
      const menuData = await getMenuItems();
      setTables(tablesData);
      setMenuItems(menuData);
    } catch (error) {
      console.error("Lỗi khi fetch data:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAvailableTables();
      setTables(data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    refetchData();
  }, []);

  const handleItemChange = (
    index: number,
    key: string,
    value: string | number
  ) => {
    const updatedItems = [...form.items];
    (updatedItems[index] as any)[key] = value;
    setForm({ ...form, items: updatedItems });
  };

  const handleAddItem = () => {
    setForm({
      ...form,
      items: [...form.items, { menu_item_id: "", quantity: 1 }],
    });
  };

  const handleSubmit = async () => {
    try {
      await createOrder(form);
      alert("Đã tạo đơn hàng");
    } catch (error) {
      console.error("Lỗi khi tạo đơn hàng:", error);
      alert("Lỗi khi tạo đơn hàng");
    }
  };

  const totalQuantity = useMemo(
    () => form.items.reduce((sum, item) => sum + item.quantity, 0),
    [form.items]
  );

  const totalPrice = useMemo(() => {
    return form.items.reduce((total, item) => {
      const menuItem = menuItems.find((m) => m.id === item.menu_item_id);
      return total + (menuItem ? menuItem.price * item.quantity : 0);
    }, 0);
  }, [form.items, menuItems]);

  return (
    <div className="space-y-4 max-w-md mx-auto mt-8">
      {tables.length === 0 ? (
        <p>⚠️ Không có bàn nào</p>
      ) : (
        <Select
          onValueChange={(value) => setForm({ ...form, table_id: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Chọn bàn" />
          </SelectTrigger>
          <SelectContent>
            {tables.map((table) => (
              <SelectItem key={table.id} value={table.id}>
                {table.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {form.items.map((item, index) => (
        <div key={index} className="space-y-2">
          <Select
            onValueChange={(value) =>
              handleItemChange(index, "menu_item_id", value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn món ăn" />
            </SelectTrigger>
            <SelectContent>
              {menuItems.length === 0
                ? null
                : menuItems.map((menu) => (
                    <SelectItem key={menu.id} value={menu.id}>
                      {menu.name} - {menu.price.toLocaleString()}đ
                    </SelectItem>
                  ))}
            </SelectContent>
          </Select>

          <Input
            type="number"
            placeholder="Số lượng"
            value={item.quantity}
            onChange={(e) =>
              handleItemChange(index, "quantity", Number(e.target.value))
            }
          />
        </div>
      ))}

      <div className="text-right">
        <p>
          Tổng số lượng: <strong>{totalQuantity}</strong>
        </p>
        <p>
          Tổng tiền: <strong>{totalPrice.toLocaleString()}đ</strong>
        </p>
      </div>

      <Button onClick={handleAddItem}>+ Thêm món</Button>
      <Button onClick={handleSubmit}>Tạo đơn hàng</Button>
    </div>
  );
}

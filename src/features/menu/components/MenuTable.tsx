// 📁 src/features/menu/components/MenuTable.tsx
import { useEffect, useState } from "react";
import { MenuItem } from "../types";
import { getMenuItems, deleteMenuItem } from "../services/menu.service";
import { Button } from "@/components/ui/button";
import { MenuForm } from "./MenuForm";

export function MenuTable() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const fetchMenu = async () => {
    const data = await getMenuItems();
    setMenu(data);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Bạn có chắc muốn xoá món này?")) {
      await deleteMenuItem(id);
      fetchMenu();
    }
  };

  return (
    <div className="space-y-4">
      <div className="w-full flex">
        <div className="w-1/4"></div>
        <div className="w-3/4 grid grid-cols-3 gap-5">
          {menu.map((item) => (
            <div className="w-full space-y-2">
              <img
                src={item.image_url}
                alt=""
                className="h-48 rounded-lg object-cover"
              />
              <p className="p-1">{item.name}</p>
              <p className="p-1">{item.price}</p>
              <div className="space-x-2">
                <Button variant="outline" onClick={() => setEditingItem(item)}>
                  Sửa
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(item.id)}
                >
                  Xoá
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-2">
          {editingItem ? "Chỉnh sửa món ăn" : "Thêm món mới"}
        </h2>
        <MenuForm
          defaultValues={editingItem ?? undefined}
          onSuccess={() => {
            setEditingItem(null);
            fetchMenu();
          }}
        />
      </div>
    </div>
  );
}

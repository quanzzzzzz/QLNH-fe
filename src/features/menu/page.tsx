// 📁 src/pages/MenuPage.tsx
import { useState } from "react";
import { MenuTable } from "@/features/menu/components/MenuTable";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MenuForm } from "@/features/menu/components/MenuForm";
import { MenuItem } from "@/features/menu/types";

export default function MenuPage() {
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => {
    setEditItem(null);
    setOpen(true);
  };

  const handleEdit = (item: MenuItem) => {
    setEditItem(item);
    setOpen(true);
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold my-4">Quản lý Thực Đơn</h1>
        <Button onClick={handleAdd}>+ Thêm món</Button>
      </div>

      <MenuTable
        onEdit={handleEdit}
        refresh={refresh}
        setRefresh={setRefresh}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editItem ? "Chỉnh sửa món ăn" : "Thêm món mới"}
            </DialogTitle>
          </DialogHeader>
          <MenuForm
            defaultValues={editItem ?? undefined}
            onSuccess={() => {
              setOpen(false);
              setRefresh(!refresh);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

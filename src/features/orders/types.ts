export interface OrderItemInput {
  menu_item_id: string;
  quantity: number;
}

export interface CreateOrder {
  table_id: string;
  items: OrderItemInput[];
}

export interface Order {
  id: string;
  status: "pending" | "preparing" | "done" | "served" | "paid";
  table_id: string;
  created_at?: string;
  items: {
    id: string;
    quantity: number;
    price: number;
    order_id: string;
    menu_item_id: string;
    menu_item?: {
      id: string;
      name: string;
      price: string;
      status: string;
      description?: string | null;
      image_url?: string;
    };
  }[];
  table?: {
    id: string;
    name: string;
    status: string;
  };
}

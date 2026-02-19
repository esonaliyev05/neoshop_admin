import React, { useEffect, useState } from "react";
import { Card, List, Select, Tag, message } from "antd";
import { api } from "../../../lib/api";

type Order = { id: string; status: string; payment_status: string; total: number; created_at: string; user_id: string };

export default function AdminOrders() {
  const [items, set_items] = useState<Order[]>([]);
  const [loading, set_loading] = useState(true);

  const load = async () => {
    set_loading(true);
    try {
      const { data } = await api.get("/admin/orders");
      set_items(data);
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Failed to load");
    } finally {
      set_loading(false);
    }
  };

  useEffect(() => { load().catch(()=>{}); }, []);

  const update_status = async (id: string, status: string) => {
    try {
      await api.patch(`/admin/orders/${id}/status`, { status });
      message.success("Updated");
      await load();
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <Card className="glass" style={{ marginBottom: 14 }}>
        <h2 className="neo_title" style={{ fontSize: 22 }}>Orders</h2>
        <div style={{ color: "rgba(255,255,255,.65)" }}>Manage order statuses</div>
      </Card>

      <Card className="glass">
        <List
          loading={loading}
          dataSource={items}
          renderItem={(o) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                    <b>#{o.id}</b>
                    <Tag color="purple">{o.status}</Tag>
                    <Tag color={o.payment_status === "paid" ? "green" : "gold"}>{o.payment_status}</Tag>
                    <span style={{ color: "rgba(255,255,255,.65)" }}>{new Date(o.created_at).toLocaleString()}</span>
                  </div>
                }
                description={
                  <div style={{ color: "rgba(255,255,255,.65)" }}>
                    user: {o.user_id} · total: <b style={{ color: "#7C5CFF" }}>${o.total.toFixed(2)}</b>
                  </div>
                }
              />
              <Select
                value={o.status}
                style={{ width: 180 }}
                onChange={(v) => update_status(o.id, v)}
                options={[
                  { label: "pending", value: "pending" },
                  { label: "paid", value: "paid" },
                  { label: "shipped", value: "shipped" },
                  { label: "delivered", value: "delivered" },
                  { label: "cancelled", value: "cancelled" },
                ]}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}

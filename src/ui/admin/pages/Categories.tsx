import React, { useEffect, useState } from "react";
import { Button, Card, Form, Input, List, Modal, message } from "antd";
import { api } from "../../../lib/api";

type Category = { id: string; name: string; created_at: string };

export default function AdminCategories() {
  const [items, set_items] = useState<Category[]>([]);
  const [open, set_open] = useState(false);
  const [loading, set_loading] = useState(false);

  const load = async () => {
    const { data } = await api.get("/admin/categories");
    set_items(data);
  };

  useEffect(() => { load().catch(()=>{}); }, []);

  const create = async (values: any) => {
    try {
      set_loading(true);
      await api.post("/admin/categories", values);
      message.success("Created");
      set_open(false);
      await load();
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Failed");
    } finally {
      set_loading(false);
    }
  };

  return (
    <div>
      <Card className="glass" style={{ marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 className="neo_title" style={{ fontSize: 22, marginBottom: 0 }}>Categories</h2>
          <div style={{ color: "rgba(255,255,255,.65)" }}>Create and manage categories</div>
        </div>
        <Button type="primary" onClick={() => set_open(true)}>New</Button>
      </Card>

      <Card className="glass">
        <List
          dataSource={items}
          renderItem={(c) => (
            <List.Item>
              <b>{c.name}</b>
              <span style={{ color: "rgba(255,255,255,.65)" }}>{c.id}</span>
            </List.Item>
          )}
        />
      </Card>

      <Modal title="Create category" open={open} onCancel={() => set_open(false)} footer={null}>
        <Form layout="vertical" onFinish={create}>
          <Form.Item label="Name" name="name" rules={[{ required: true }]}>
            <Input placeholder="e.g. Accessories" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>Create</Button>
        </Form>
      </Modal>
    </div>
  );
}

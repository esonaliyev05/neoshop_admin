import React, { useEffect, useMemo, useState } from "react";
import { Button, Card, Form, Input, InputNumber, List, Modal, Select, Switch, message } from "antd";
import { api } from "../../../lib/api";

type Category = { id: string; name: string };
type Product = { id: string; title: string; price: number; stock: number; is_active: boolean; category_id: string };

export default function AdminProducts() {
  const [categories, set_categories] = useState<Category[]>([]);
  const [items, set_items] = useState<Product[]>([]);
  const [open, set_open] = useState(false);
  const [loading, set_loading] = useState(false);

  const load = async () => {
    const [c, p] = await Promise.all([api.get("/admin/categories"), api.get("/admin/products")]);
    set_categories(c.data);
    set_items(p.data);
  };

  useEffect(() => { load().catch(()=>{}); }, []);

  const options = useMemo(() => categories.map(c => ({ label: c.name, value: c.id })), [categories]);

  const create = async (values: any) => {
    try {
      set_loading(true);
      await api.post("/admin/products", values);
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
          <h2 className="neo_title" style={{ fontSize: 22, marginBottom: 0 }}>Products</h2>
          <div style={{ color: "rgba(255,255,255,.65)" }}>Create and manage products</div>
        </div>
        <Button type="primary" onClick={() => set_open(true)}>New</Button>
      </Card>

      <Card className="glass">
        <List
          dataSource={items}
          renderItem={(p) => (
            <List.Item>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <b>{p.title}</b>
                <span style={{ color: "rgba(255,255,255,.65)", fontSize: 12 }}>{p.id}</span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontWeight: 900, color: "#7C5CFF" }}>${p.price}</span>
                <span style={{ color: "rgba(255,255,255,.65)" }}>stock: {p.stock}</span>
                <span style={{ color: "rgba(255,255,255,.65)" }}>active: {String(p.is_active)}</span>
              </div>
            </List.Item>
          )}
        />
      </Card>

      <Modal title="Create product" open={open} onCancel={() => set_open(false)} footer={null} width={560}>
        <Form layout="vertical" onFinish={create} initialValues={{ is_active: true, stock: 10 }}>
          <Form.Item label="Title" name="title" rules={[{ required: true }]}>
            <Input placeholder="Product title" />
          </Form.Item>
          <Form.Item label="Description" name="description" rules={[{ required: true }]}>
            <Input.TextArea rows={4} placeholder="Describe product..." />
          </Form.Item>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Form.Item label="Price" name="price" rules={[{ required: true }]}>
              <InputNumber min={0.01} step={0.5} style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item label="Stock" name="stock">
              <InputNumber min={0} step={1} style={{ width: "100%" }} />
            </Form.Item>
          </div>

          <Form.Item label="Category" name="category_id" rules={[{ required: true }]}>
            <Select options={options} placeholder="Select category" />
          </Form.Item>

          <Form.Item label="Image URL" name="image_url">
            <Input placeholder="https://..." />
          </Form.Item>

          <Form.Item label="Active" name="is_active" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={loading}>Create</Button>
        </Form>
      </Modal>
    </div>
  );
}

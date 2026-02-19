import React, { useState } from "react";
import { Button, Card, Form, Input, Segmented, message } from "antd";
import { useNavigate } from "react-router-dom";
import { api, set_auth_token } from "../../lib/api";
import { save_auth } from "../../lib/storage";

export default function Login() {
  const nav = useNavigate();
  const [mode, set_mode] = useState<"admin" | "user">("admin");
  const [loading, set_loading] = useState(false);

  const preset = mode === "admin"
    ? { email: "admin@shop.local", password: "admin123" }
    : { email: "user@shop.local", password: "user123" };

  const on_finish = async (values: any) => {
    try {
      set_loading(true);
      const { data } = await api.post("/auth/login", values);
      save_auth({ token: data.token, user: data.user });
      set_auth_token(data.token);
      message.success("Welcome!");
      nav(data.user.role === "admin" ? "/admin" : "/");
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Login failed");
    } finally {
      set_loading(false);
    }
  };

  return (
    <div className="neo_container" style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>
      <Card className="glass" style={{ width: 420 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 className="neo_title" style={{ fontSize: 22 }}>NeoShop Admin Login</h2>
          <span className="neo_badge">JWT + Swagger</span>
        </div>

        <Form layout="vertical" onFinish={on_finish} initialValues={preset}>
          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input placeholder="email" />
          </Form.Item>
          <Form.Item label="Password" name="password" rules={[{ required: true }]}>
            <Input.Password placeholder="password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Login
          </Button>

          <div style={{ marginTop: 12, color: "rgba(255,255,255,.65)", fontSize: 12 }}>
            Demo: user/user123, admin/admin123
          </div>
        </Form>
      </Card>
    </div>
  );
}

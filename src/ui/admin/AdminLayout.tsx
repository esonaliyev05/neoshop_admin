import React from "react";
import { Layout, Menu, Button, message } from "antd";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  AppstoreOutlined,
  TagsOutlined,
  ShoppingOutlined,
  DashboardOutlined,
  LogoutOutlined,
  HomeOutlined
} from "@ant-design/icons";
import { clear_auth } from "../../lib/storage";
import { set_auth_token } from "../../lib/api";

const { Header, Sider, Content } = Layout;

export default function AdminLayout() {
  const nav = useNavigate();
  const loc = useLocation();

  const logout = () => {
    clear_auth();
    set_auth_token(null);
    message.info("Logged out");
    nav("/");
  };

  const selected = loc.pathname.startsWith("/admin/products") ? "products"
    : loc.pathname.startsWith("/admin/categories") ? "categories"
    : loc.pathname.startsWith("/admin/orders") ? "orders"
    : "dashboard";

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={240} style={{ background: "rgba(255,255,255,.05)", borderRight: "1px solid rgba(255,255,255,.12)" }}>
        <div style={{ padding: 18, fontWeight: 900, letterSpacing: .5 }}>
          NeoShop <span style={{ color: "#7C5CFF" }}>Admin</span>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selected]}
          items={[
            { key: "dashboard", icon: <DashboardOutlined />, label: <Link to="/admin">Dashboard</Link> },
            { key: "products", icon: <AppstoreOutlined />, label: <Link to="/admin/products">Products</Link> },
            { key: "categories", icon: <TagsOutlined />, label: <Link to="/admin/categories">Categories</Link> },
            { key: "orders", icon: <ShoppingOutlined />, label: <Link to="/admin/orders">Orders</Link> },
          ]}
          style={{ background: "transparent" }}
        />
      </Sider>

      <Layout>
        <Header style={{ background: "rgba(255,255,255,.04)", borderBottom: "1px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="http://localhost:5000/docs" target="_blank" rel="noreferrer">
              <Button ghost>Swagger</Button>
            </a>
            <Link to="/"><Button icon={<HomeOutlined />} ghost>Shop</Button></Link>
          </div>
          <Button onClick={logout} icon={<LogoutOutlined />} danger ghost>Logout</Button>
        </Header>

        <Content style={{ padding: 18 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}

import React, { useEffect, useState } from "react";
import { Card, Col, Row, Statistic } from "antd";
import { api } from "../../../lib/api";

export default function Dashboard() {
  const [data, set_data] = useState<{ users: number; categories: number; products: number; orders: number } | null>(null);

  useEffect(() => {
    (async () => {
      const [u, c, p, o] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/categories"),
        api.get("/admin/products"),
        api.get("/admin/orders"),
      ]);
      set_data({ users: u.data.length, categories: c.data.length, products: p.data.length, orders: o.data.length });
    })().catch(() => {});
  }, []);

  return (
    <div>
      <Card className="glass" style={{ marginBottom: 14 }}>
        <h2 className="neo_title" style={{ fontSize: 22 }}>Dashboard</h2>
        <div style={{ color: "rgba(255,255,255,.65)" }}>Quick overview</div>
      </Card>

      <Row gutter={[14, 14]}>
        <Col xs={24} md={6}><Card className="glass"><Statistic title="Users" value={data?.users ?? "—"} /></Card></Col>
        <Col xs={24} md={6}><Card className="glass"><Statistic title="Categories" value={data?.categories ?? "—"} /></Card></Col>
        <Col xs={24} md={6}><Card className="glass"><Statistic title="Products" value={data?.products ?? "—"} /></Card></Col>
        <Col xs={24} md={6}><Card className="glass"><Statistic title="Orders" value={data?.orders ?? "—"} /></Card></Col>
      </Row>

      <Card className="glass" style={{ marginTop: 14 }}>
        <div style={{ color: "rgba(255,255,255,.65)" }}>
          Tip: open Swagger for API testing: <b>http://localhost:5000/docs</b>
        </div>
      </Card>
    </div>
  );
}

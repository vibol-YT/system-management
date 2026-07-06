import { useEffect, useState } from "react";

import productService from "../services/product.service";
import categoryService from "../services/category.service";
import supplierService from "../services/supplier.service";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  TrendingUp,
  Package,
  Layers,
  Truck,
  Activity,
  Phone,
  MapPin,
  Mail,
  DollarSign,
  AlertTriangle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LabelList,
} from "recharts";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const normalize = (res) => {
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.data?.data)) return res.data.data;
    return [];
  };

  const loadData = async () => {
    try {
      const [p, c, s] = await Promise.all([
        productService.getAllProducts(),
        categoryService.getAllCategories(),
        supplierService.getAllSuppliers(),
      ]);

      setProducts(normalize(p));
      setCategories(normalize(c));
      setSuppliers(normalize(s));
    } catch (err) {
      console.log(err);
    }
  };

  const num = (v) => Number(v) || 0;

  const totalRevenue = products.reduce(
    (sum, product) =>
      sum + Number(product.price || 0) * Number(product.quantity || 0),
    0,
  );
  const totalStock = products.reduce((sum, item) => sum + num(item.qty), 0);

  const stats = [
    {
      title: "Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      description: "Total inventory value",
      icon: TrendingUp,
      iconColor: "text-emerald-500",
      bg: "from-emerald-50 to-emerald-100",
    },
    {
      title: "Products",
      value: products.length,
      description: "Available products",
      icon: Package,
      iconColor: "text-blue-500",
      bg: "from-blue-50 to-blue-100",
    },
    {
      title: "Categories",
      value: categories.length,
      description: "Product categories",
      icon: Layers,
      iconColor: "text-purple-500",
      bg: "from-purple-50 to-purple-100",
    },
    {
      title: "Suppliers",
      value: suppliers.length,
      description: "Registered suppliers",
      icon: Truck,
      iconColor: "text-orange-500",
      bg: "from-orange-50 to-orange-100",
    },
  ];
  const revenueData = [
    { month: "Jan", sales: 12000 },
    { month: "Feb", sales: 18000 },
    { month: "Mar", sales: 14000 },
    { month: "Apr", sales: 24000 },
    { month: "May", sales: 21000 },
    { month: "Jun", sales: 32000 },
  ];

  const inventoryData = [
    {
      name: "In Stock",
      value: products.filter((p) => Number(p.quantity) > 20).length,
    },
    {
      name: "Low Stock",
      value: products.filter(
        (p) => Number(p.quantity) > 0 && Number(p.quantity) <= 20,
      ).length,
    },
    {
      name: "Out Stock",
      value: products.filter((p) => Number(p.quantity) === 0).length,
    },
  ];

  const topProducts = [...products]
    .sort((a, b) => num(b.price) - num(a.price))
    .slice(0, 5);

  const branchData = [
    { branch: "Phnom Penh", sales: 45000 },
    { branch: "Siem Reap", sales: 28000 },
    { branch: "Battambang", sales: 22000 },
    { branch: "Sihanoukville", sales: 19000 },
    { branch: "Kampong Cham", sales: 17500 },
    { branch: "Takeo", sales: 16000 },
    { branch: "Kampot", sales: 14500 },
    { branch: "Pursat", sales: 13200 },
    { branch: "Kandal", sales: 12500 },
    { branch: "Banteay Meanchey", sales: 11800 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>

        <p className="text-slate-500">Business Analytics Overview</p>
      </div>

      {/* KPI */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <Card
              key={index}
              className="
          overflow-hidden
          border-0
          shadow-sm
          hover:shadow-lg
          transition-all
          duration-300
          hover:-translate-y-1
        "
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <h2 className="text-3xl font-bold text-slate-800">
                      {item.value}
                    </h2>

                    <p className="text-xs text-slate-400">{item.description}</p>
                  </div>

                  <div
                    className={`
                h-14 w-14
                rounded-2xl
                bg-gradient-to-br
                ${item.bg}
                flex items-center justify-center
              `}
                  >
                    <Icon size={28} className={item.iconColor} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
          </CardHeader>

          <CardContent className="h-[350px]">
            <ResponsiveContainer>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="sales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#4F46E5"
                  strokeWidth={3}
                  fill="url(#sales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Inventory Status</CardTitle>

            <p className="text-sm text-muted-foreground">
              Stock distribution overview
            </p>
          </CardHeader>

          <CardContent>
            {/* Summary */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="rounded-xl bg-green-50 p-3 text-center">
                <p className="text-xs text-green-600 font-medium">In Stock</p>

                <h3 className="text-xl font-bold text-green-700">
                  {inventoryData[0]?.value || 0}
                </h3>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 text-center">
                <p className="text-xs text-amber-600 font-medium">Low Stock</p>

                <h3 className="text-xl font-bold text-amber-700">
                  {inventoryData[1]?.value || 0}
                </h3>
              </div>

              <div className="rounded-xl bg-red-50 p-3 text-center">
                <p className="text-xs text-red-600 font-medium">Out Stock</p>

                <h3 className="text-xl font-bold text-red-700">
                  {inventoryData[2]?.value || 0}
                </h3>
              </div>
            </div>

            {/* Chart */}
            <div className="h-[220px] relative">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={inventoryData}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={4}
                    strokeWidth={4}
                  >
                    <Cell fill="#22c55e" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#ef4444" />
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold">{products.length}</span>

                <span className="text-xs text-muted-foreground">Products</span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-3 mt-4">
              {inventoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor:
                          index === 0
                            ? "#22c55e"
                            : index === 1
                              ? "#f59e0b"
                              : "#ef4444",
                      }}
                    />

                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>

                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* PRODUCTS + SUPPLIERS */}
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🏆 Top Products
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Best selling products based on inventory value
            </p>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {topProducts.map((p, index) => (
                <div
                  key={p.product_id}
                  className="
            flex items-center justify-between
            p-3 rounded-xl
            border
            hover:bg-slate-50
            transition-all
          "
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div
                      className="
                h-8 w-8
                rounded-full
                bg-indigo-100
                text-indigo-600
                flex items-center justify-center
                text-sm font-bold
              "
                    >
                      #{index + 1}
                    </div>

                    {/* Product Image */}
                    <img
                      src={
                        p.image
                          ? `http://localhost:5000/uploads/products/${p.image}`
                          : "https://placehold.co/80x80"
                      }
                      alt={p.title}
                      className="
                w-14 h-14
                rounded-xl
                object-cover
                border
              "
                    />

                    {/* Info */}
                    <div>
                      <h3 className="font-semibold text-slate-800">
                        {p.title}
                      </h3>

                      <p className="text-xs text-slate-500">
                        Stock: {p.quantity}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-bold text-green-600 text-lg">
                      ${Number(p.price).toLocaleString()}
                    </p>

                    <span
                      className="
                text-xs
                bg-green-100
                text-green-600
                px-2 py-1
                rounded-full
              "
                    >
                      Best Seller
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              Top Suppliers
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Key supplier partners
            </p>
          </CardHeader>

          <CardContent className="space-y-4">
            {suppliers.slice(0, 5).map((supplier, index) => (
              <div
                key={supplier.supplier_id}
                className="
          flex items-center justify-between
          p-4 rounded-xl
          border
          hover:bg-slate-50
          hover:shadow-sm
          transition-all
        "
              >
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="
              w-12 h-12
              rounded-full
              bg-gradient-to-r
              from-blue-500
              to-indigo-600
              text-white
              flex items-center justify-center
              font-bold
            "
                  >
                    {supplier.supplier_name?.charAt(0)}
                  </div>

                  {/* Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-slate-800">
                        {supplier.supplier_name}
                      </p>

                      <span
                        className="
                  text-xs
                  px-2 py-1
                  bg-blue-100
                  text-blue-600
                  rounded-full
                "
                      >
                        #{index + 1}
                      </span>
                    </div>

                    <div className="mt-1 space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Mail className="w-3 h-3" />
                        {supplier.email}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="text-right">
                  <div
                    className="
              px-3 py-1
              rounded-full
              bg-green-100
              text-green-700
              text-xs
              font-medium
            "
                  >
                    Active
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* BRANCH PERFORMANCE */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* LEFT */}
        {/* BRANCH ANALYTICS */}
        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold">
                  Branch Overview
                </CardTitle>

                <p className="text-sm text-muted-foreground">
                  Revenue distribution across branches
                </p>
              </div>

              <div className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                Live Data
              </div>
            </div>
          </CardHeader>

          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={branchData}
                margin={{ top: 20, right: 10, left: -10, bottom: 5 }}
              >
                <defs>
                  {/* GREEN */}
                  <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0.7} />
                  </linearGradient>

                  {/* YELLOW */}
                  <linearGradient id="barYellow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#d97706" stopOpacity={0.7} />
                  </linearGradient>

                  {/* RED */}
                  <linearGradient id="barRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0.7} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eef2f7"
                />

                <XAxis
                  dataKey="branch"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />

                <YAxis axisLine={false} tickLine={false} />

                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                  }}
                />

                <Bar dataKey="sales" radius={[10, 10, 0, 0]}>
                  {branchData.map((item, index) => {
                    const value = item.sales;

                    // 3 COLOR RULE
                    let fill = "url(#barGreen)";

                    if (value < 15000) fill = "url(#barRed)";
                    else if (value < 25000) fill = "url(#barYellow)";

                    return <Cell key={index} fill={fill} />;
                  })}

                  <LabelList
                    dataKey="sales"
                    position="top"
                    formatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>

          {/* LEGEND */}
          <div className="flex items-center justify-between px-6 pb-4">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                High
              </span>

              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                Medium
              </span>

              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                Low
              </span>
            </div>

            <p className="text-xs text-slate-400">Based on revenue threshold</p>
          </div>
        </Card>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-4">
          {/* Inventory Value */}
          <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-500 to-green-600 text-white">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-emerald-100">Inventory Value</p>

                  <h2 className="text-3xl font-bold mt-2">
                    ${totalRevenue.toLocaleString()}
                  </h2>

                  <p className="text-xs text-emerald-100 mt-1">
                    Total inventory worth
                  </p>
                </div>

                <DollarSign size={38} />
              </div>
            </CardContent>
          </Card>

          {/* Total Stock */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Stock</p>

                  <h2 className="text-3xl font-bold mt-2 text-indigo-600">
                    {totalStock}
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Available items
                  </p>
                </div>

                <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Package className="text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Low Stock Alert */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Low Stock Alert
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-orange-600">
                    {
                      products.filter((p) => Number(p.quantity || p.qty) <= 10)
                        .length
                    }
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Need restocking
                  </p>
                </div>

                <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center">
                  <AlertTriangle className="text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

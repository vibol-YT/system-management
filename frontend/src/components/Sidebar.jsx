import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Package,
  Folder,
  Truck,
  Boxes,
  List,
  ChevronDown,
  Plus,
  Edit,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

export default function AppSidebar() {
  const location = useLocation();

  const [openProducts, setOpenProducts] = useState(true);
  const [openCategories, setOpenCategories] = useState(true);
  const [openSuppliers, setOpenSuppliers] = useState(true);
  const isActive = (path) => location.pathname === path;

  const isPrefixActive = (path) => location.pathname.startsWith(path);

  const activeStyle = "bg-primary/10 text-primary border-l-4 border-primary";

  return (
    <Sidebar>
      {/* Logo */}
      <SidebarHeader className="border-b">
        <Link to="/" className="flex items-center gap-3 px-2 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Boxes size={22} />
          </div>

          <div>
            <h2 className="font-bold text-lg">StockFlow</h2>
            <p className="text-xs text-muted-foreground">Inventory System</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* Dashboard */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className={isActive("/") ? activeStyle : "hover:bg-muted"}
                >
                  <Link to="/">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* PRODUCTS */}
              <div
                onClick={() => setOpenProducts(!openProducts)}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer rounded-md transition hover:bg-muted ${
                  isPrefixActive("/products") ? "bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">
                    Products
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openProducts ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openProducts && (
                <div className="ml-6 mt-1 space-y-1">
                  <Link
                    to="/products/all"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/products/all") ? activeStyle : "hover:bg-muted"
                    }`}
                  >
                    <List className="w-4 h-4" />
                    All Products
                  </Link>

                  <Link
                    to="/products"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/products") ? activeStyle : "hover:bg-muted"
                    }`}
                  >
                    <Package className="w-4 h-4" />
                    Report
                  </Link>

                  <Link
                    to="/products/create"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/products/create")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    Upload Product
                  </Link>

                  <Link
                    to="/products"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isPrefixActive("/products/edit")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Edit className="w-4 h-4" />
                    Edit Product
                  </Link>
                </div>
              )}

              {/* CATEGORIES */}
              <div
                onClick={() => setOpenCategories(!openCategories)}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer rounded-md transition hover:bg-muted ${
                  isPrefixActive("/categories") ? "bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <Folder className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">
                    Categories
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openCategories ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openCategories && (
                <div className="ml-6 mt-1 space-y-1">
                  <Link
                    to="/categories"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/categories") ? activeStyle : "hover:bg-muted"
                    }`}
                  >
                    <List className="w-4 h-4" />
                    Category List
                  </Link>

                  <Link
                    to="/categories/create"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/categories/create")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    Add Category
                  </Link>

                  <Link
                    to="/categories"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isPrefixActive("/categories/edit")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Edit className="w-4 h-4" />
                    Edit Category
                  </Link>
                </div>
              )}
              {/* SUPPLIERS */}
              <div
                onClick={() => setOpenSuppliers(!openSuppliers)}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer rounded-md transition hover:bg-muted ${
                  isPrefixActive("/suppliers") ? "bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">
                    Suppliers
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSuppliers ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openSuppliers && (
                <div className="ml-6 mt-1 space-y-1">
                  <Link
                    to="/suppliers"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/suppliers") ? activeStyle : "hover:bg-muted"
                    }`}
                  >
                    <List className="w-4 h-4" />
                    Supplier List
                  </Link>

                  <Link
                    to="/suppliers/create"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isActive("/suppliers/create")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    Add Supplier
                  </Link>

                  <Link
                    to="/suppliers/edit"
                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md transition ${
                      isPrefixActive("/suppliers/edit")
                        ? activeStyle
                        : "hover:bg-muted"
                    }`}
                  >
                    <Edit className="w-4 h-4" />
                    Edit Supplier
                  </Link>
                </div>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

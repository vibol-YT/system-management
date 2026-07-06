import { useEffect, useState } from "react";
import productService from "../../services/product.service";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import {
  Search,
  Package,
  Boxes,
  DollarSign,
} from "lucide-react";

export default function AllProductsReview() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  const fetchProducts = async () => {
    try {
      const res = await productService.getAllProducts();

      console.log(res);

      setProducts(res.data || []);
    } catch (error) {
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Search
  const filteredProducts = products.filter((item) =>
    item.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Statistics
  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  const totalValue = products.reduce(
    (sum, item) =>
      sum +
      Number(item.price) * Number(item.quantity),
    0
  );

  // Pagination
  const indexOfLastItem =
    currentPage * itemsPerPage;

  const indexOfFirstItem =
    indexOfLastItem - itemsPerPage;

  const currentProducts =
    filteredProducts.slice(
      indexOfFirstItem,
      indexOfLastItem
    );

  const totalPages = Math.ceil(
    filteredProducts.length / itemsPerPage
  );

  if (loading) {
    return (
      <div className="p-6">
        Loading products...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Product Review
        </h1>

        <p className="text-muted-foreground">
          Inventory overview
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-3">

        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Total Products
              </p>

              <h2 className="text-3xl font-bold">
                {products.length}
              </h2>
            </div>

            <Package className="h-8 w-8 text-blue-500" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Total Stock
              </p>

              <h2 className="text-3xl font-bold">
                {totalStock}
              </h2>
            </div>

            <Boxes className="h-8 w-8 text-green-500" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Inventory Value
              </p>

              <h2 className="text-3xl font-bold">
                ${totalValue.toLocaleString()}
              </h2>
            </div>

            <DollarSign className="h-8 w-8 text-yellow-500" />
          </CardContent>
        </Card>

      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

            <Input
              placeholder="Search product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-semibold">
          All Products
        </h2>
        <p className="text-sm text-muted-foreground">
          Review and manage your inventory
        </p>
      </div>

      {/* Product Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {currentProducts.map((product) => (
          <Card
            key={product.product_id}
            className="
              overflow-hidden
              hover:shadow-xl
              transition-all
              duration-300
              hover:-translate-y-1
            "
          >

            {/* Image */}
            <div className="relative">

              <img
                src={`http://localhost:5000/uploads/products/${product.image}`}
                alt={product.title}
                className="w-full h-52 object-cover"
              />

              <span
                className={`
                  absolute top-3 right-3
                  text-xs px-3 py-1 rounded-full text-white
                  ${
                    product.status === "Active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }
                `}
              >
                {product.status}
              </span>

            </div>

            <CardContent className="p-4">

              <h3 className="font-semibold text-lg truncate">
                {product.title}
              </h3>

              <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                {product.description}
              </p>

              <div className="mt-4 flex justify-between items-center">

                <span className="text-2xl font-bold text-green-600">
                  ${product.price}
                </span>

                <span className="text-sm text-gray-500">
                  Qty: {product.quantity}
                </span>

              </div>

              {/* Stock Bar */}
              <div className="mt-4">

                <div className="flex justify-between text-xs mb-1">
                  <span>Stock</span>
                  <span>
                    {product.quantity}
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">

                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{
                      width: `${Math.min(
                        Number(product.quantity),
                        100
                      )}%`,
                    }}
                  />

                </div>

              </div>

              {/* Footer */}
              <div className="mt-4 border-t pt-3 text-xs text-gray-500 space-y-1">

                <p>
                  Category ID:{" "}
                  {product.category_id}
                </p>

                <p>
                  Supplier ID:{" "}
                  {product.supplier_id}
                </p>

                <p>
                  Product ID:{" "}
                  {product.product_id}
                </p>

              </div>

            </CardContent>

          </Card>
        ))}

      </div>

      {/* Empty State */}
      {currentProducts.length === 0 && (
        <Card>
          <CardContent className="p-10 text-center text-gray-500">
            No products found
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.max(prev - 1, 1)
              )
            }
            disabled={currentPage === 1}
            className="
              px-4 py-2 border rounded
              disabled:opacity-50
            "
          >
            Previous
          </button>

          {[...Array(totalPages)].map(
            (_, index) => (
              <button
                key={index}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
                className={`
                  px-4 py-2 border rounded
                  ${
                    currentPage === index + 1
                      ? "bg-black text-white"
                      : ""
                  }
                `}
              >
                {index + 1}
              </button>
            )
          )}

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(
                  prev + 1,
                  totalPages
                )
              )
            }
            disabled={
              currentPage === totalPages
            }
            className="
              px-4 py-2 border rounded
              disabled:opacity-50
            "
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}
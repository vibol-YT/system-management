import { useEffect, useState } from "react";
import productService from "../../services/product.service";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, CheckCircle, Boxes } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import { Plus, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Swal from "sweetalert2";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await productService.getAllProducts();
      setProducts(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This product will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      setDeletingId(id);

      await productService.deleteProduct(id);

      const updatedProducts = products.filter((p) => p.product_id !== id);

      setProducts(updatedProducts);

      const newTotalPages = Math.ceil(updatedProducts.length / itemsPerPage);

      if (currentPage > newTotalPages && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }

      Swal.fire("Deleted!", "Product has been deleted.", "success");
    } catch (error) {
      console.log(error);
      Swal.fire("Error!", "Delete failed.", "error");
    } finally {
      setDeletingId(null);
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const endIndex = startIndex + itemsPerPage;

  const currentProducts = products.slice(startIndex, endIndex);

  if (loading) {
    return <div className="flex justify-center py-10">Loading products...</div>;
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Product Management</h1>
          <p className="text-muted-foreground">
            Manage your products inventory
          </p>
        </div>

        <Button onClick={() => navigate("/products/create")}>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Total Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium">
                Total Products
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                All products in inventory
              </p>
            </div>
            <Package className="h-6 w-6 text-primary" />
          </CardHeader>

          <CardContent>
            <h2 className="text-3xl font-bold">{products.length}</h2>
          </CardContent>
        </Card>

        {/* Active Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium">
                Active Products
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Currently available products
              </p>
            </div>
            <CheckCircle className="h-6 w-6 text-green-600" />
          </CardHeader>

          <CardContent>
            <h2 className="text-3xl font-bold text-green-600">
              {
                products.filter((p) => p.status?.toLowerCase() === "active")
                  .length
              }
            </h2>
          </CardContent>
        </Card>

        {/* Total Stock */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
              <p className="text-xs text-muted-foreground">
                Total quantity in warehouse
              </p>
            </div>
            <Boxes className="h-6 w-6 text-blue-600" />
          </CardHeader>

          <CardContent>
            <h2 className="text-3xl font-bold text-blue-600">
              {products.reduce((sum, p) => sum + Number(p.quantity), 0)}
            </h2>
          </CardContent>
        </Card>
      </div>

      {/* TABLE */}
      <Card>
        <CardHeader>
          <CardTitle>Products List</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {currentProducts.length > 0 ? (
                currentProducts.map((p) => (
                  <TableRow key={p.product_id}>
                    <TableCell>{p.product_id}</TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={`http://localhost:5000/uploads/products/${p.image}`}
                          alt={p.title}
                          className="w-12 h-12 rounded object-cover"
                        />

                        <div>
                          <p className="font-medium">{p.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {p.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>${p.price}</TableCell>

                    <TableCell>{p.quantity}</TableCell>

                    <TableCell>{p.category_id}</TableCell>

                    <TableCell>{p.supplier_id}</TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          p.status?.toLowerCase() === "active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {p.status}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {new Date(p.created_at).toLocaleDateString()}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() =>
                            navigate(`/products/edit/${p.product_id}`)
                          }
                        >
                          <Edit className="h-4 w-4" />
                        </Button>

                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => handleDelete(p.product_id)}
                          disabled={deletingId === p.product_id}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    No products found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* PAGINATION */}
          {products.length > 0 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1} - {Math.min(endIndex, products.length)}{" "}
                of {products.length} products
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </Button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <Button
                    key={index}
                    size="sm"
                    variant={currentPage === index + 1 ? "default" : "outline"}
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

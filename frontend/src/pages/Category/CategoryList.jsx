import { useEffect, useState } from "react";
import categoryService from "../../services/category.service";
import { Plus, Edit, Trash2 } from "lucide-react";

import { FolderOpen, CheckCircle, XCircle, CalendarDays } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  //  PAGINATION STATE
  const [page, setPage] = useState(1);
  const limit = 5;

  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await categoryService.getAllCategories();

      console.log(response);

      setCategories(response.data || response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  //  STATUS NORMALIZE FIX
  const normalizeStatus = (status) => {
    if (!status) return "active";
    return status.toString().toLowerCase();
  };

  //  STATS
  const totalCategories = categories.length;

  const activeCategories = categories.filter(
    (item) => normalizeStatus(item.status) === "active",
  ).length;

  const inactiveCategories = categories.filter(
    (item) => normalizeStatus(item.status) === "inactive",
  ).length;

  const thisMonthCategories = categories.filter((item) => {
    if (!item.created_at) return false;

    const createdDate = new Date(item.created_at);
    const now = new Date();

    return (
      createdDate.getMonth() === now.getMonth() &&
      createdDate.getFullYear() === now.getFullYear()
    );
  }).length;

const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Delete Category?",
    text: "You won't be able to recover this category!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    await categoryService.deleteCategory(id);

    setCategories(
      categories.filter(
        (item) => item.category_id !== id
      )
    );

    Swal.fire({
      title: "Deleted!",
      text: "Category has been deleted.",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      title: "Error!",
      text:
        error?.response?.data?.message ||
        "Failed to delete category",
      icon: "error",
    });
  }
};

  // PAGINATION LOGIC
  const startIndex = (page - 1) * limit;
  const paginatedData = categories.slice(startIndex, startIndex + limit);
  const totalPages = Math.ceil(categories.length / limit);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        Loading categories...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* TOTAL */}
        <Card className="hover:shadow-md transition">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Categories</p>
              <h2 className="text-3xl font-bold">{totalCategories}</h2>
              <p className="text-xs text-gray-500">All registered categories</p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <FolderOpen className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        {/* ACTIVE */}
        <Card className="hover:shadow-md transition">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Categories</p>
              <h2 className="text-3xl font-bold text-green-600">
                {activeCategories}
              </h2>
              <p className="text-xs text-gray-500">Currently enabled</p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        {/* INACTIVE */}
        <Card className="hover:shadow-md transition">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Inactive Categories
              </p>
              <h2 className="text-3xl font-bold text-red-600">
                {inactiveCategories}
              </h2>
              <p className="text-xs text-gray-500">Disabled items</p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-red-100 flex items-center justify-center">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
          </CardContent>
        </Card>

        {/* THIS MONTH */}
        <Card className="hover:shadow-md transition">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <h2 className="text-3xl font-bold text-purple-600">
                {thisMonthCategories}
              </h2>
              <p className="text-xs text-gray-500">New categories added</p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <CalendarDays className="h-6 w-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TABLE */}
      <Card>
        <CardHeader className="flex justify-between">
          <div>
            <CardTitle>Category Management</CardTitle>
          </div>

          <Button onClick={() => navigate("/categories/create")}>
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>
        </CardHeader>

        <CardContent>
          {/* TABLE */}
          <div className="rounded-lg border overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4 text-left">ID</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Description</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Created</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedData.map((item, index) => {
                  const status = normalizeStatus(item.status);
                  const isInactive = status === "inactive";

                  return (
                    <tr key={item.category_id} className="border-t">
                      <td className="p-4">{startIndex + index + 1}</td>

                      <td className="p-4 font-semibold">
                        {item.category_name}
                      </td>

                      <td className="p-4">{item.description}</td>

                      <td className="p-4 text-center">
                        <Badge
                          className={
                            isInactive
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }
                        >
                          {status}
                        </Badge>
                      </td>

                      <td className="p-4 text-center">
                        {new Date(item.created_at).toLocaleDateString()}
                      </td>

                      <td className="p-4">
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              navigate(`/categories/edit/${item.category_id}`)
                            }
                          >
                            <Edit className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(item.category_id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* PAGINATION CONTROLS */}
          <div className="flex justify-between items-center mt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>

            <span className="text-sm">
              Page {page} / {totalPages || 1}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

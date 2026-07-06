import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import categoryService from "../../services/category.service";

import { FolderPlus, Save, ArrowLeft } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CategoryCreate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    category_name: "",
    description: "",
    status: "Active",
  });

  const categoryOptions = [
    "Electronics",
    "Furniture",
    "Accessories",
    "Stationery",
    "Clothing",
    "Books",
    "Sports",
    "Beauty",
    "Food & Beverage",
    "Home Appliances",
  ];

  // 🔥 FIXED SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // normalize status (VERY IMPORTANT for DB)
      const payload = {
        category_name: formData.category_name,
        description: formData.description || "",
        status:
          formData.status?.toLowerCase() === "inactive"
            ? "Inactive"
            : "Active",
      };

      await categoryService.createCategory(payload);

      toast.success("Category created successfully");

      navigate("/categories");
    } catch (error) {
      console.error("CREATE ERROR:", error);

      toast.error(
        error?.response?.data?.message || "Failed to create category"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <FolderPlus className="w-10 h-10 text-blue-600" />
        <h1 className="text-3xl font-bold">Create Category</h1>
      </div>

      {/* FORM */}
      <Card>
        <CardHeader>
          <CardTitle>Category Form</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* CATEGORY NAME */}
            <div className="space-y-2">
              <Label>Category Name</Label>

              <Select
                value={formData.category_name}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    category_name: value,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent>
                  {categoryOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* STATUS */}
            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    status: value,
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-2">
              <Label>Description</Label>

              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Enter description..."
              />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/categories")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Cancel
              </Button>

              <Button type="submit" disabled={loading}>
                <Save className="w-4 h-4 mr-2" />
                {loading ? "Saving..." : "Save"}
              </Button>

            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}
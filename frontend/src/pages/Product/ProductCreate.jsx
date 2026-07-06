import { useState } from "react";
import { useNavigate } from "react-router-dom";
import productService from "../../services/product.service";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

import {
  Upload,
  ArrowLeft,
} from "lucide-react";

export default function ProductCreate() {
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState(null);
  const [image, setImage] = useState(null);

  

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    quantity: "",
    category_id: "",
    supplier_id: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("quantity", formData.quantity);
      data.append("category_id", formData.category_id);
      data.append("supplier_id", formData.supplier_id);
      data.append("status", formData.status);

      if (image) {
        data.append("image", image);
      }

      const res = await productService.createProduct(data);

      console.log(res.data);

      toast.success("Product created successfully");

      navigate("/products");
    } catch (error) {
      console.error(error);
      alert("Failed to create product");
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Create Product
          </h1>

          <p className="text-muted-foreground">
            Add a new product to inventory
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => navigate("/products")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

      </div>

      <Card>

        <CardHeader>
          <CardTitle>
            Product Information
          </CardTitle>
        </CardHeader>

        <CardContent>

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >

            {/* Image */}
            <div>

              <label className="font-medium">
                Product Image
              </label>

              <div className="mt-3 flex items-center gap-4">

                <div className="w-40 h-40 border rounded-xl overflow-hidden flex items-center justify-center bg-gray-100">

                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Upload className="w-10 h-10 text-gray-400" />
                  )}

                </div>

                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

              </div>

            </div>

            {/* Form */}
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-medium">
                  Product Title
                </label>

                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Dell Laptop"
                />
              </div>

              <div>
                <label className="font-medium">
                  Price
                </label>

                <Input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="1200"
                />
              </div>

              <div>
                <label className="font-medium">
                  Quantity
                </label>

                <Input
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="10"
                />
              </div>

              <div>
                <label className="font-medium">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full h-10 border rounded-md px-3"
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>
              </div>

              <div>
                <label className="font-medium">
                  Category
                </label>

                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  className="w-full h-10 border rounded-md px-3"
                >
                  <option value="">
                    Select Category
                  </option>

                  <option value="1">
                    Electronics
                  </option>

                  <option value="2">
                    Furniture
                  </option>

                  <option value="3">
                    Accessories
                  </option>

                </select>
              </div>

              <div>
                <label className="font-medium">
                  Supplier
                </label>

                <select
                  name="supplier_id"
                  value={formData.supplier_id}
                  onChange={handleChange}
                  className="w-full h-10 border rounded-md px-3"
                >
                  <option value="">
                    Select Supplier
                  </option>

                  <option value="1">
                    Supplier 1
                  </option>

                  <option value="2">
                    Supplier 2
                  </option>

                  <option value="3">
                    Supplier 3
                  </option>

                </select>
              </div>

            </div>

            {/* Description */}
            <div>

              <label className="font-medium">
                Description
              </label>

              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Product description..."
              />

            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/products")}
              >
                Cancel
              </Button>

              <Button type="submit">
                Save Product
              </Button>

            </div>

          </form>

        </CardContent>

      </Card>

    </div>
  );
}
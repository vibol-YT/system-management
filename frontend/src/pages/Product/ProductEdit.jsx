import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  Save,
  Loader2,
} from "lucide-react";

export default function ProductEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    quantity: "",
    category_id: "",
    supplier_id: "",
    status: "Active",
  });

  // =====================
  // FETCH PRODUCT
  // =====================
  const fetchProduct = async () => {
    try {
      const res = await productService.getProductById(id);
      const product = res?.data || res;

      setFormData({
        title: product.title || "",
        description: product.description || "",
        price: product.price || "",
        quantity: product.quantity || "",
        category_id: product.category_id || "",
        supplier_id: product.supplier_id || "",
        status: product.status || "Active",
      });

      if (product.image) {
        setImagePreview(
          `http://localhost:5000/uploads/products/${product.image}`
        );
      }
    } catch (error) {
      toast.error("Failed to load product");
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // =====================
  // HANDLERS
  // =====================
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

  // =====================
  // SUBMIT
  // =====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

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

      await productService.updateProduct(id, data);

      toast.success("Product updated successfully");
      navigate("/products");
    } catch (error) {
      console.log(error);
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER (same as create) */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit Product</h1>
          <p className="text-muted-foreground">
            Update product information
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

      {/* CARD */}
      <Card>
        <CardHeader>
          <CardTitle>Product Information</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* IMAGE (same as create) */}
            <div>
              <label className="font-medium">Product Image</label>

              <div className="mt-3 flex items-center gap-4">
                <div className="w-40 h-40 border rounded-xl overflow-hidden flex items-center justify-center bg-gray-100">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      className="w-full h-full object-cover"
                      alt="preview"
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

            {/* FORM GRID (same as create) */}
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-medium">Product Title</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-medium">Price</label>
                <Input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-medium">Quantity</label>
                <Input
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-medium">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full h-10 border rounded-md px-3"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div>
                <label className="font-medium">Category</label>
                <Input
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-medium">Supplier</label>
                <Input
                  name="supplier_id"
                  value={formData.supplier_id}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="font-medium">Description</label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
              />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/products")}
              >
                Cancel
              </Button>

              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Update Product
                  </>
                )}
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}
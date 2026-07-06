import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import supplierService from "../../services/supplier.service";

import { Plus, Edit, Trash2, Truck, Phone, Mail, MapPin } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);

      const response = await supplierService.getAllSuppliers();

      const list = response?.data;

      setSuppliers(Array.isArray(list) ? list : []);
    } catch (error) {
      console.error(error);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Supplier?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await supplierService.deleteSupplier(id);

      await fetchSuppliers();

      Swal.fire({
        icon: "success",
        title: "Deleted",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: error?.response?.data?.message || "Something went wrong",
      });
    }
  };

  const totalSuppliers = suppliers.length;

const addressSuppliers = suppliers.filter(
  (s) => s.address && s.address.trim() !== ""
).length;

const thisMonthSuppliers = suppliers.filter((s) => {
  if (!s.created_at) return false;

  const created = new Date(s.created_at);
  const now = new Date();

  return (
    created.getMonth() === now.getMonth() &&
    created.getFullYear() === now.getFullYear()
  );
}).length;

if (loading) {
  return (
    <div className="p-6 space-y-4">
      <div className="h-10 w-48 bg-gray-200 animate-pulse rounded" />
      <div className="h-40 bg-gray-200 animate-pulse rounded" />
    </div>
  );
}

  return (
    <div className="p-6 space-y-6">
      {/* STATS */}
<div className="grid md:grid-cols-3 gap-4">

  {/* TOTAL */}
  <Card className="hover:shadow-md transition">
    <CardContent className="pt-6 flex justify-between items-center">
      <div>
        <p className="text-sm text-muted-foreground">
          Total Suppliers
        </p>
        <h2 className="text-3xl font-bold">
          {totalSuppliers}
        </h2>
        <p className="text-xs text-gray-500">
          All registered suppliers
        </p>
      </div>

      <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
        <Truck className="text-blue-600 w-6 h-6" />
      </div>
    </CardContent>
  </Card>

  {/* ACTIVE */}
{/* ADDRESS */}
<Card className="hover:shadow-md transition">
  <CardContent className="pt-6 flex justify-between items-center">
    <div>
      <p className="text-sm text-muted-foreground">
        Address
      </p>

      <h2 className="text-3xl font-bold text-green-600">
        {addressSuppliers}
      </h2>

      <p className="text-xs text-gray-500">
        Supplier locations
      </p>
    </div>

    <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
      <MapPin className="text-green-600 w-6 h-6" />
    </div>
  </CardContent>
</Card>

  {/* THIS MONTH */}
  <Card className="hover:shadow-md transition">
    <CardContent className="pt-6 flex justify-between items-center">
      <div>
        <p className="text-sm text-muted-foreground">
          This Month
        </p>
        <h2 className="text-3xl font-bold text-purple-600">
          {thisMonthSuppliers}
        </h2>
        <p className="text-xs text-gray-500">
          New suppliers added
        </p>
      </div>

      <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
        <Mail className="text-purple-600 w-6 h-6" />
      </div>
    </CardContent>
  </Card>

</div>

      {/* TABLE */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <CardTitle>Supplier Management</CardTitle>

          <Button onClick={() => navigate("/suppliers/create")}>
            <Plus className="w-4 h-4 mr-2" />
            Add Supplier
          </Button>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4 text-left">No.</th>
                  <th className="p-4 text-left">Supplier Name</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Address</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {suppliers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center p-10 text-gray-500">
                      No suppliers found
                    </td>
                  </tr>
                ) : (
                  suppliers.map((item, index) => (
                    <tr
                      key={item.supplier_id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      {/* NO */}
                      <td className="p-4 font-medium text-gray-600">
                        {index + 1}
                      </td>

                      {/* NAME */}
                      <td className="p-4 font-semibold">
                        {item.supplier_name}
                      </td>

                      {/* PHONE */}
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4 text-blue-500" />
                          {item.phone}
                        </div>
                      </td>

                      {/* EMAIL */}
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-4 h-4 text-green-500" />
                          {item.email}
                        </div>
                      </td>

                      {/* ADDRESS */}
                      <td className="p-4 text-gray-600">{item.address}</td>

                      {/* ACTIONS */}
                      <td className="p-4">
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              navigate(`/suppliers/edit/${item.supplier_id}`)
                            }
                          >
                            <Edit className="w-4 h-4" />
                          </Button>

                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(item.supplier_id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

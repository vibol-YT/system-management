import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import supplierService from "../../services/supplier.service";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { User, Phone, Mail, MapPin, ChevronDown } from "lucide-react";

export default function SupplierEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [form, setForm] = useState({
    supplier_name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [openSupplier, setOpenSupplier] = useState(false);
  const [openAddress, setOpenAddress] = useState(false);

  const supplierOptions = [
    "Global Tech Co",
    "Asia Supply Ltd",
    "Phnom Penh Trading",
    "ABC Electronics",
    "Mekong Distribution",
    "Khmer Tech Supply",
  ];

  const addressOptions = [
    "Phnom Penh",
    "Siem Reap",
    "Battambang",
    "Kampong Cham",
    "Kandal",
    "Sihanoukville",
  ];

  // ✅ Load supplier data
  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        setFetching(true);

        const res = await supplierService.getSupplierById(id);

        setForm({
          supplier_name: res?.data?.supplier_name || "",
          phone: res?.data?.phone || "",
          email: res?.data?.email || "",
          address: res?.data?.address || "",
        });
      } catch (err) {
        Swal.fire("Error", "Failed to load supplier", "error");
      } finally {
        setFetching(false);
      }
    };

    if (id) fetchSupplier();
  }, [id]);

  // ✅ Update supplier
  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!form.supplier_name || !form.phone) {
        return Swal.fire("Warning", "Name & phone required", "warning");
      }

      const res = await supplierService.updateSupplier(id, form);

      Swal.fire(
        "Success",
        res?.message || "Supplier updated successfully",
        "success"
      );

      navigate("/suppliers");
    } catch (err) {
      Swal.fire(
        "Error",
        err?.response?.data?.message || err.message,
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading supplier...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-4xl space-y-6">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Edit Supplier
            </h2>
            <p className="text-gray-500 mt-1">
              Update supplier information
            </p>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-xl shadow-md"
          >
            {loading ? "Updating..." : "Update Supplier"}
          </Button>
        </div>

        {/* FORM CARD */}
        <Card className="rounded-2xl shadow-xl border border-gray-100">
          <CardContent className="p-8 space-y-10">

            <div className="grid md:grid-cols-2 gap-6">

              {/* SUPPLIER NAME */}
              <div className="space-y-4 relative">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User className="w-4 h-4 text-blue-500" />
                  Supplier Name
                </label>

                <div
                  onClick={() => setOpenSupplier(!openSupplier)}
                  className="flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-400 shadow-sm"
                >
                  <span className={form.supplier_name ? "" : "text-gray-400"}>
                    {form.supplier_name || "Select supplier"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>

                {openSupplier && (
                  <>
                    <div
                      className="fixed inset-0"
                      onClick={() => setOpenSupplier(false)}
                    />

                    <div className="absolute w-full mt-2 bg-white border rounded-xl shadow-2xl max-h-56 overflow-auto z-50">
                      {supplierOptions.map((item) => (
                        <div
                          key={item}
                          onClick={() => {
                            setForm((prev) => ({
                              ...prev,
                              supplier_name: item,
                            }));
                            setOpenSupplier(false);
                          }}
                          className="px-4 py-2 cursor-pointer hover:bg-blue-50"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* PHONE */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Phone className="w-4 h-4 text-green-500" />
                  Phone
                </label>

                <Input
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="Enter phone"
                  className="h-11 rounded-xl"
                />
              </div>

              {/* EMAIL */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Mail className="w-4 h-4 text-purple-500" />
                  Email
                </label>

                <Input
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="Enter email"
                  className="h-11 rounded-xl"
                />
              </div>

              {/* ADDRESS */}
              <div className="space-y-4 relative">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <MapPin className="w-4 h-4 text-red-500" />
                  Address
                </label>

                <div
                  onClick={() => setOpenAddress(!openAddress)}
                  className="flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-400 shadow-sm"
                >
                  <span className={form.address ? "" : "text-gray-400"}>
                    {form.address || "Select address"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>

                {openAddress && (
                  <>
                    <div
                      className="fixed inset-0"
                      onClick={() => setOpenAddress(false)}
                    />

                    <div className="absolute w-full mt-2 bg-white border rounded-xl shadow-2xl max-h-56 overflow-auto z-50">
                      {addressOptions.map((item) => (
                        <div
                          key={item}
                          onClick={() => {
                            setForm((prev) => ({
                              ...prev,
                              address: item,
                            }));
                            setOpenAddress(false);
                          }}
                          className="px-4 py-2 cursor-pointer hover:bg-blue-50"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* FOOTER BUTTON */}
            <div className="flex justify-end border-t pt-6">
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="px-8 py-2 rounded-xl shadow-md"
              >
                {loading ? "Updating..." : "Update Supplier"}
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
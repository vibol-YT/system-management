import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import supplierService from "../../services/supplier.service";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { User, Phone, Mail, MapPin, ChevronDown } from "lucide-react";

export default function SupplierCreate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!form.supplier_name || !form.phone) {
        return Swal.fire("Warning", "Name & phone required", "warning");
      }

      const res = await supplierService.createSupplier(form);

      Swal.fire(
        "Success",
        res?.message || "Supplier created successfully",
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-4xl space-y-6">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Create Supplier
            </h2>
            <p className="text-gray-500 mt-1">
              Add new supplier information to system
            </p>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-xl shadow-md"
          >
            {loading ? "Saving..." : "Save Supplier"}
          </Button>
        </div>

        {/* FORM CARD */}
        <Card className="rounded-2xl shadow-xl border border-gray-100 h-120">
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
                  className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-400 transition shadow-sm"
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

                    <div className="absolute w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-2xl max-h-56 overflow-auto z-50">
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
                          className="px-4 py-2 cursor-pointer hover:bg-blue-50 transition"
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
                  className="h-11 rounded-xl border-gray-200 focus:border-blue-400"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                />
              </div>

              {/* EMAIL */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Mail className="w-4 h-4 text-purple-500" />
                  Email
                </label>

                <Input
                  className="h-11 rounded-xl border-gray-200 focus:border-blue-400"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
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
                  className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-400 transition shadow-sm"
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

                    <div className="absolute w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-2xl max-h-56 overflow-auto z-50">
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
                          className="px-4 py-2 cursor-pointer hover:bg-blue-50 transition"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* SUBMIT */}
            <div className="flex justify-end border-t pt-6 mt-10">
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="px-8 py-2 rounded-xl shadow-md"
              >
                {loading ? "Saving..." : "Save Supplier"}
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { User, Phone, Mail, MapPin, ChevronDown } from "lucide-react";

export default function SupplierForm({
  form,
  setForm,
  onSubmit,
  loading,
  title,
}) {
  const [openSupplier, setOpenSupplier] = useState(false);
  const [openAddress, setOpenAddress] = useState(false);

  const supplierOptions = [
    "Global Tech Co",
    "Asia Supply Ltd",
    "Phnom Penh Trading",
    "ABC Electronics",
    "Mekong Distribution",
    "Khmer Tech Supply",
    "Angkor Electronics Wholesale",
    "Southeast Supply Co",
    "Diamond Tech Cambodia",
    "City Trade Group",
  ];

  const addressOptions = [
    "Phnom Penh",
    "Siem Reap",
    "Battambang",
    "Kampong Cham",
    "Kampong Speu",
    "Kandal",
    "Preah Sihanouk",
    "Takeo",
    "Svay Rieng",
    "Kampot",
  ];

  

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="w-full max-w-5xl space-y-6">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
            <p className="text-gray-500">Supplier management form</p>
          </div>

          <Button onClick={onSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save Supplier"}
          </Button>
        </div>

        {/* FORM CARD */}
        <Card className="shadow-xl border-0 rounded-2xl h-120">
          <CardContent className="p-8 space-y-8">

            <div className="grid md:grid-cols-2 gap-8">

              {/* SUPPLIER NAME */}
              <div className="space-y-2 relative">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <User className="w-4 h-4 text-blue-500" />
                  Supplier Name
                </label>

                <div
                  onClick={() => setOpenSupplier(!openSupplier)}
                  className="flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-500 transition"
                >
                  <span className={form?.supplier_name ? "" : "text-gray-400"}>
                    {form?.supplier_name || "Select supplier"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>

                {openSupplier && (
                  <>
                    {/* OVERLAY */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenSupplier(false)}
                    />

                    {/* DROPDOWN */}
                    <div className="absolute top-full left-0 mt-2 w-full bg-white border rounded-xl shadow-xl max-h-56 overflow-auto z-50">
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
                          className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* PHONE */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Phone className="w-4 h-4 text-green-500" />
                  Phone
                </label>

                <Input
                  className="rounded-xl h-11"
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
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Mail className="w-4 h-4 text-purple-500" />
                  Email
                </label>

                <Input
                  className="rounded-xl h-11"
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
              <div className="space-y-2 relative">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-red-500" />
                  Address
                </label>

                <div
                  onClick={() => setOpenAddress(!openAddress)}
                  className="flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer bg-white hover:border-blue-500 transition"
                >
                  <span className={form?.address ? "" : "text-gray-400"}>
                    {form?.address || "Select address"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>

                {openAddress && (
                  <>
                    {/* OVERLAY */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenAddress(false)}
                    />

                    {/* DROPDOWN */}
                    <div className="absolute top-full left-0 mt-2 w-full bg-white border rounded-xl shadow-xl max-h-56 overflow-auto z-50">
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
                          className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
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
            <div className="flex justify-end border-t pt-6">
              <Button
                onClick={onSubmit}
                disabled={loading}
                className="px-10 py-2 rounded-xl"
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
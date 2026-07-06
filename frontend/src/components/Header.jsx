import {
  Bell,
  Search,
  Menu,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Header({
  title = "Dashboard",
}) {
  return (
    <header className="h-16 border-b bg-white px-10 flex items-center justify-between w-full">
      {/* Left */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            {title}
          </h1>

          <p className="text-sm text-gray-500">
            Inventory Management System
          </p>
        </div>
      </div>

      {/* Center */}
      <div className="hidden md:flex items-center relative w-96">
        <Search className="absolute left-3 h-4 w-4 text-gray-400" />

        <Input
          placeholder="Search products..."
          className="pl-10"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
        >
          <Bell className="h-5 w-5" />

          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </Button>

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
            <User className="h-5 w-5" />
          </div>

          <div className="hidden md:block">
            <p className="font-medium text-sm">
              Administrator
            </p>

            <p className="text-xs text-gray-500">
              admin@example.com
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
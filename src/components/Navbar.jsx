import React from "react";
import { useNavigate } from "react-router-dom";
import { School } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import Darkmode from "../pages/Darkmode";

const Navbar = () => {
  const navigate = useNavigate();
  const user = true; // Replace with actual auth state

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    // clear auth state if needed
    navigate("/login");
  };

  const handlesettings = () => {
    navigate("/Settings");
  };

  const handleAdmin = () => {
    navigate("/admin");
  };

  return (
    <div className="h-16 dark:bg-[#0A0A0A]/90 bg-white/80 border-b dark:border-b-gray-800 fixed top-0 left-0 right-0 flex items-center px-4 backdrop-blur-md shadow-sm duration-300 z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">

        {/* Left - Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 p-1 rounded-lg">
            <School size={26} className="text-white" />
          </div>
          <h1 className="hidden md:block font-extrabold text-2xl bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            E Learning
          </h1>
        </div>

        {/* Right - Admin Button, User Menu & Dark Mode */}
        <div className="flex items-center gap-4">
          {user && (
            <Button
              onClick={handleAdmin}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            >
              Admin
            </Button>
          )}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer hover:scale-105 transition-transform duration-200">
                  <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem>My Learning</DropdownMenuItem>
                  <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={handlesettings}>Settings</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogin}>
                  Login
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="hover:border-blue-500 hover:text-blue-500 transition-all"
                onClick={handleLogin}
              >
                Login
              </Button>
              <Button
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90 transition-all"
                onClick={() => navigate("/signup")}
              >
                Signup
              </Button>
            </div>
          )}
          <Darkmode />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

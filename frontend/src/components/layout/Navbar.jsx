import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import useAuth from "../../hooks/useAuth";

import logo from "../../assets/images/logos/logo.png";

const Navbar = () => {
  const [open, setOpen] =
    useState(false);

  const { user, logout } =
    useAuth();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <img
              src={logo}
              alt="logo"
              className="w-25 h-40 object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/">
              Home
            </Link>

            <Link to="/marketplace">
              Marketplace
            </Link>

            {!user && (
              <>
                <Link to="/login">
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-green-600 text-white px-5 py-2 rounded-lg"
                >
                  Register
                </Link>
              </>
            )}

            {user && (
              <>
                <button
                  onClick={
                    logout
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}
          </nav>

          <button
            onClick={() =>
              setOpen(!open)
            }
            className="md:hidden"
          >
            {open ? (
              <X />
            ) : (
              <Menu />
            )}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-5 flex flex-col gap-4">
            <Link to="/">
              Home
            </Link>

            <Link to="/marketplace">
              Marketplace
            </Link>

            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
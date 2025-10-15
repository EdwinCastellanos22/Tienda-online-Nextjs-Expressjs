import {useActionState} from "react";

import { PiShoppingBag } from 'react-icons/pi';
import { CgProfile } from 'react-icons/cg';
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { CiShoppingCart } from 'react-icons/ci';
import { AiOutlineEye, AiOutlinePlus, AiOutlineLogin, AiOutlineUserAdd } from 'react-icons/ai';

export default function Navbar({ token, user, cart}) {

    return (
        <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 text-gray-800 shadow-lg z-10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center sm:flex-row flex-col gap-4">
                <h1 className="text-2xl font-extrabold tracking-wide text-purple-700">My E-commerce Store</h1>

                <nav className="flex items-center space-x-6">
                    {token ? (
                        <>
                            <a href="/profile" className="hover:text-purple-500 transition flex items-center gap-1 hover:scale-110">
                                <CgProfile /> Profile
                            </a>

                            {/* Solo admin puede ver Dashboard */}
                            {user && user.role == 'admin' && (
                                <a href="/dashboard" className="hover:text-purple-500 transition flex items-center hover:scale-110 gap-1">
                                    <MdOutlineAdminPanelSettings /> Dashboard
                                </a>
                            )}

                            <div className="relative hover:scale-110">
                                <a href="/cart" className="hover:text-purple-500 transition flex items-center gap-1">
                                    <CiShoppingCart size={24} /> Cart
                                </a>
                                {cart.length > 0 && (
                                    <span className="absolute -top-2 -right-3 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-400 rounded-full shadow-lg animate-pulse">
                                        {cart.length}
                                    </span>
                                )}
                            </div>

                            <a href="/orders" className="hover:text-purple-500 transition flex items-center gap-1 hover:scale-110">
                                <PiShoppingBag /> Orders
                            </a>
                        </>
                    ) : (
                        <>
                            <a href="/login" className="hover:text-purple-500 transition flex items-center gap-1">
                                <AiOutlineLogin size={20} /> Login
                            </a>
                            <a href="/register" className="hover:text-purple-500 transition flex items-center gap-1">
                                <AiOutlineUserAdd size={20} /> Register
                            </a>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}
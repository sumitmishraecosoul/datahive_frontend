import React from 'react';
import { IoIosNotifications } from "react-icons/io";
import { CiSettings } from "react-icons/ci";
import { CiUser } from "react-icons/ci";

const KineticaNavbar = () => {
    return (
        <div className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-6">

            <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-800">Inventory Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
                <button className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                    <IoIosNotifications size={25} />
                </button>
                
                <button className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                    <CiSettings size={25} />
                </button>
                <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200">
                    <CiUser size={20} />
                </button>
            </div>
        </div>
    );
};

export default KineticaNavbar;

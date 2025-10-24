import React from "react";
import { Plus } from "lucide-react";
const Header = ({ onCreate }) => {
    return (
        <header className="flex justify-between items-center mb-8 bg-white shadow-sm rounded-xl p-4">
            <h1 className="text-3xl font-bold text-gray-800"> Task Management Dashboard </h1>
            <button onClick={onCreate} className="bg-[#3498db] hover:bg-[#2980B9] text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2 shadow cursor-pointer" > <Plus size={18} /> Create Task </button>
        </header>
    );
};
export default Header;
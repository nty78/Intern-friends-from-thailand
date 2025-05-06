import React from "react";
import { FiSearch } from "react-icons/fi";

interface InputProps {
  classNames?: string | string[];
}

const Search: React.FC<InputProps> = ({ classNames }) => {
  return (
    <div className={`flex items-center w-full max-w-xs bg-gray-100 px-4 py-3 rounded-full ${classNames}`}>
      <FiSearch className="text-gray-500 mr-2" size={16} />
      <input
        type="text"
        placeholder="Search"
        className="bg-transparent focus:outline-none text-sm text-gray-700 w-full placeholder-gray-500"
      />
    </div>
  );
};

export default Search;

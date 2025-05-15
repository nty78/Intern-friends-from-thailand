import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React from "react";

interface InputProps {
  classNames?: string | string[];
  icon?: boolean;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

const Search: React.FC<InputProps> = ({ classNames, icon = false, isOpen, setIsOpen }) => {
  const toggleInput = () => {
    if (setIsOpen) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div
      className={`flex items-center bg-gray-100 transition-all duration-300 overflow-hidden ${
        typeof classNames === "string" ? classNames : classNames?.join(" ")
      } ${icon ? (isOpen ? "w-full px-4 py-3 rounded-full" : "w-10 h-10 rounded-full justify-center") : "w-full max-w-xs px-4 py-3 rounded-full"}`}>
      <button onClick={icon ? toggleInput : undefined} className="focus:outline-none">
        <MagnifyingGlassIcon className="text-gray-500 w-5 h-5" />
      </button>
      <input
        type="text"
        placeholder="Search"
        className={`bg-transparent focus:outline-none text-sm text-gray-700 placeholder-gray-500 ml-2 transition-all duration-150 ${
          icon ? (isOpen ? "w-full opacity-100 ml-2" : "hidden") : "w-full opacity-100"
        }`}
        style={{ minWidth: icon && !isOpen ? 0 : undefined }}
      />
    </div>
  );
};

export default Search;

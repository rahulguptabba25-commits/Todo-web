import { FiMenu, FiSearch } from "react-icons/fi";

export default function Sidebar({ onClose }: { onClose: () => void }) {
  return (
    <div className="font-sans">
      <div className="flex justify-between">
        <h1 className="font-bold text-lg">Menu</h1>

        <button className="cursor-pointer" onClick={onClose}>
          <FiMenu size={24} />
        </button>
      </div>
      <search className="mt-2 flex items-center gap-3 p-1 pl-3 border-1 rounded-md border-gray-300">
        <FiSearch size={16} className="font-bold" />
        <input className="placeholder:text-sm mt-0.5 focus:outline-none
        placeholder:font-bold
        placeholder:text-gray-700" type='text' placeholder='Search'/>
      </search>
    </div>
  );
}

import React from 'react';
import { ChevronDown } from 'lucide-react';

interface CustomDropdownProps {
    name: string;
    placeholder: string;
    options: string[];
    value: string;
    onChange: (name: string, value: string) => void;
    isOpen: boolean;
    onToggle: (name: string) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
    name,
    placeholder,
    options,
    value,
    onChange,
    isOpen,
    onToggle
}) => {
    const handleSelect = (option: string) => {
        onChange(name, option);
    };

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => onToggle(name)}
                className="inputfield capitalize w-full rounded-md border border-gray-300 p-3 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-left flex items-center justify-between hover:border-gray-400 transition-colors"
            >
                <span className={value ? 'text-black' : 'text-gray-400'}>
                    {value || placeholder}
                </span>
                <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
                />
            </button>
            
            {isOpen && (
                <div className="absolute capitalize z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {options.map((option) => (
                        <div
                            key={option}
                            onClick={() => handleSelect(option)}
                            className={`px-4 py-3 cursor-pointer hover:bg-purple-50 transition-colors ${
                                value === option ? 'bg-purple-100 text-purple-700 font-medium' : 'text-gray-700'
                            }`}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomDropdown;
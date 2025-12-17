import { Filter, ChevronDown } from "lucide-react";
import React from "react";

/**
 * Select component for rendering a dropdown list. (Works for both array of primitive values like numbers and also array of object with object fields provided  )
 * @param {Object} param0 - Props for the component.
 * @param {string} param0.name - Name of the select element.
 * @param {string} param0.value - Current value of the select element.
 * @param {function} param0.handleChange - Function to call on change.
 * @param {Array} param0.choices - Array of options for the select.
 * @param {string} param0.placeholder - Placeholder text for the select.
 * @param {React.ElementType} param0.icon - Icon component to display.
 * @returns {JSX.Element} The rendered select component.
 */


const Select = ({
    name,
    value = "",
    handleChange,
    choices = [],
    placeholder = "-- Select an option --",
    icon,
    valueField = "id", // default field for object value
    labelField = "name", // default field for object display
}) => {
    
    // Check if choices are objects
    const isObjectArray = choices.length > 0 && typeof choices[0] === "object";

    const Icon = icon || Filter;

    return (
        <div className="relative flex items-center gap-2 bg-gray-50 border border-gray-300 rounded-xl hover:bg-gray-100 transition-colors px-2 min-w-0">
            <Icon className="absolute top-1/2 -translate-y-1/2 left-3 h-4 w-4 text-gray-500 shrink-0" />

            <select
                name={name}
                value={value}
                onChange={handleChange}
                className={`w-full min-w-0 pl-9 pr-7 py-2 appearance-none bg-transparent outline-none font-medium capitalize truncate
                    ${!value || value === "" ? "text-gray-400" : "text-gray-800"}`}
            >
                <option key="placeholder" value="" hidden>
                    {placeholder}
                </option>

                {choices.map((choice) => {
                    if (isObjectArray) {
                        return (
                            <option
                                key={choice[valueField]}
                                value={choice[valueField]}
                                className="text-gray-800"
                            >
                                {choice[labelField]}
                            </option>
                        );
                    } else {
                        return (
                            <option
                                key={choice}
                                value={choice.toLowerCase()}
                                className="text-gray-800"
                            >
                                {choice}
                            </option>
                        );
                    }
                })}
            </select>

            <ChevronDown className="absolute top-1/2 -translate-y-1/2 right-3 h-4 w-4 text-gray-500 shrink-0" />
        </div>
    );
};

export default Select;
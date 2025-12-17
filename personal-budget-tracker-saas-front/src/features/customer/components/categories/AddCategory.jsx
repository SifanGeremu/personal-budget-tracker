import { Book, Car, Gamepad, Heart, Pizza, ShoppingCart } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

function AddCategory() {
    const icons = [
        { name: "Pizza", icon: <Pizza /> },
        { name: "Car", icon: <Car /> },
        { name: "Gamepad", icon: <Gamepad /> },
        { name: "Heart", icon: <Heart /> },
        { name: "ShoppingCart", icon: <ShoppingCart /> },
        { name: "Book", icon: <Book /> },
    ];

  const colors = [
  "bg-gradient-to-r from-red-400 to-red-600",
  "bg-gradient-to-r from-blue-400 to-indigo-600",
  "bg-gradient-to-r from-green-400 to-emerald-600",
  "bg-gradient-to-r from-yellow-400 to-orange-500",
  "bg-gradient-to-r from-pink-400 to-rose-600",
  "bg-gradient-to-r from-purple-400 to-indigo-600",
];


    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [selectedColor, setSelectedColor] = useState(colors[0]);
    const [selectedIcon, setSelectedIcon] = useState(icons[0].name);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCategory = {
            name,
            description,
            color: selectedColor,
            icon: selectedIcon,
        };

        console.log("New Category:", newCategory);
    };

    const previewRef = useRef(null); 


    useEffect(() => {
        if (previewRef.current) {
            previewRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [name, description, selectedColor, selectedIcon]);

    const currentIcon = icons.find((icon) => icon.name === selectedIcon)?.icon;
    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-full w-[900px]  mx-auto p-6 bg-white rounded-2xl shadow-lg overflow-y-auto max-h-[90vh]"
        >
            <h2 className="text-2xl font-bold mb-4">Add New Category</h2>

            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Category Name</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="border w-full p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g: Travel & Vaccation"
                    required
                />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border w-full p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="4"
                    placeholder="Enter category description"
                ></textarea>
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Choose Color</label>

                <div className="flex flex-wrap gap-2 ">
                    {colors.map((color) => (
                        <span
                            key={color}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform transform hover:scale-110 focus:outline-none ${color} ${selectedColor === color ? "ring-2 ring-offset-2 ring-primary" : ""}`}
                            onClick={() => setSelectedColor(color)}
                        ></span>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Choose Icon</label>
                <div className="flex flex-wrap gap-2">
                    {icons.map((icon) => (
                        <span
                            key={icon.name}
                            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-transform transform hover:scale-110 ${selectedIcon === icon.name ? "ring-2 ring-offset-2 ring-primary" : ""}`}
                            onClick={() => setSelectedIcon(icon.name)}
                        >
                            {icon.icon}
                        </span>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium  mt-2 mb-2"> Category preview </label>
                <div
                    ref={previewRef}
                    className="flex flex-col items-center justify-center mb-6 gap-2"
                >
                    <div
                        className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl ${selectedColor} shadow-md`}
                    >
                        {currentIcon}
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-bold">{name || "Category Name"}</h3>
                        <p className="text-sm text-smalltext">
                            {description || "Category description"}
                        </p>
                    </div>
                </div>
            </div>
            <button
                type="submit"
                className="w-full mt-4 bg-primary text-white font-bold py-2 rounded-lg shadow hover:scale-105 transition-all duration-200"
            >
                Add Category
            </button>
        </form>
    );
}

export default AddCategory;

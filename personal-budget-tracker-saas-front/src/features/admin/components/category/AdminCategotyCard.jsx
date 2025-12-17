import { Edit, Trash } from "lucide-react";
import React from "react";

function AdminCategotyCard({ icon, iconbg, title, description, usage, amount }) {
    return (
        <div className="border p-4 rounded-lg shadow-md">
            <div className={`mb-4 p-2 rounded-lg shadow-md text-white w-12 h-12 ${iconbg}`}>
                {icon}
            </div>
            <div className="">
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="text-sm text-smalltext">{description}</p>

                <div className="flex justify-between mt-4">
                    <div>
                        <p className="text-sm text-smalltext">usage </p>
                        <p className="font-semibold">{usage}</p>
                    </div>

                    <div>
                        <p className="text-sm text-smalltext">Total amount: </p>
                        <p className="font-bold"> ${amount}</p>
                    </div>
                </div>
            </div> 

            <div className="flex gap-2 mt-4 text-xs text-smalltext font-semibold cursor-pointer"> 
                <div className="flex gap-1 hover:text-blue-500 ">
                    <Edit size={15}/> <p>Edit</p>
                </div>
                <div className="flex gap-1 hover:text-red-500">
                    <Trash size={15}/> <p>Delete</p>
                </div>
            </div>
        </div>
    );
}

export default AdminCategotyCard;

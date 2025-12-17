import { Mail, Phone, Calendar, Clock } from "lucide-react";

const Profile = ({ user }) => {
    return (
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 @min-sm:p-6">
            <div className="flex  items-start gap-6 max-xs:flex-col">
                <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center transition-all xs:rounded-2xl">
                    <span className="text-white font-bold text-2xl">{user.initials}</span>
                </div>
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-0 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                        <div className="flex gap-4">
                            <span className="px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                                {user.status}
                            </span>
                            <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
                                {user.subscription}
                            </span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-gray-600">
                            <Mail className="h-4 w-4" />
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="h-4 w-4" />
                            <span>{user.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>Joined {user.joinDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span>Last active {user.lastActive}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;

import React from "react";
import { Card, CardDescription, CardFooter } from "../components/ui/card";
import { TestimonialsData } from "../lib/Data";
import { Star } from "lucide-react";
const Testimonials = () => {
    return (
        <div
            id="reviews"
            className=" w-full flex flex-col justify-center items-center  py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-white"
        >
            <div className="text-center space-y-6 mb-16">
                <h2
                    className="text-3xl lg:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text 
            text-transparent"
                >
                    <span>Loved by thousands</span>
                    <br />
                    <span>of users worldwide</span>
                </h2>
                <p className="text-md w-[80%] md:w-full lg:text-xl text-slate-600 max-w-2xl mx-auto">
                    <span>
                        See what our users have to say about their experience with Financia.
                    </span>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {TestimonialsData.map((items) => (
                    <Card
                        key={items.id}
                        className={
                            "p-8 bg-white/80 backdrop-blur-sm border w-[384px] h-[260px] border-slate-200/40 rounded-3xl  hover:shadow-slate-200/60 hover:shadow-xl transition-all duration-300"
                        }
                    >
                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className="w-5 h-5 text-yellow-400 fill-current"
                                    fill="currentColor"
                                />
                            ))}
                        </div>
                        <CardDescription>
                            <p className="text-slate-700 leading-relaxed italic md:text-[16px]">
                                <span>"{items.description}"</span>
                            </p>
                        </CardDescription>
                        <CardFooter className={"px-0"}>
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center
                         text-white font-bold"
                                >
                                    <span>{items.avatar}</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{items.name}</p>
                                    <p className="text-slate-600 text-sm">{items.role}</p>
                                </div>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;

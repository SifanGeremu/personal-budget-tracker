import React from "react";
import { Star, CircleCheck } from "lucide-react";

function Pricing() {
  return (
    <div className="items-center justify-center mt-8 mb-10">
      <div>
        <h1 className="text-4xl text-center font-bold  ">
          Simple <span className="text-primary"> Pricing </span>{" "}
        </h1>
        <p className="text-center mt-4 text-smalltext">
          Choose the perfect plan for your business. All plans include a
          14-day free trial.
        </p>
       
      </div>

      <div>
        <div className="flex flex-col md:flex-row gap-8 justify-center mt-8 ">
          <div className="border-2 border-smalltext/50 rounded-lg p-6 w-80 shadow-2xl">
            <h1 className="text-xl font-bold"> Starter </h1>
            <p className="text-sm text-smalltext mt-2">
              Great for individuals tracking personal expenses
            </p>
            <p className="text-smalltext mt-2">
              {" "}
              <span className="text-6xl font-bold"> $19</span>/month
            </p>
            <div className="items-center justify-center rounded-4xl bg-black text-white p-2 mt-4 w-50 h-10 text-center ml-8 cursor-pointer">
              <h1>Start Free Trial </h1>
            </div>
            <ul className="mt-4 text-smalltext space-y-4">
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Track income & expenses  {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Budget planner
                {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Mobile app access{" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Basic reporting{" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Email support{" "}
              </li>
              
            </ul>
          </div>

          <div className="relative border-2 border-primary rounded-lg p-6 w-80 shadow-primary shadow-3xl ">
            <div className="absolute  -top-15 right-24 left-22 w-35 h-10 rounded-4xl pt-2 bg-primary mt-10 ">
              <h1 className="flex items-center gap-2 text-center text-white  text-sm font-bold">
                {" "}
                <Star className="text-xs pl-2" /> Most Popular
              </h1>
            </div>
            <h1 className="text-xl font-bold"> Professional </h1>
            <p className="text-sm text-smalltext mt-2">
              Ideal for small businesses and freelancers
            </p>
            <p className="text-smalltext mt-2">
              {" "}
              <span className="text-6xl font-bold"> $79</span>/month
            </p>
            <div className="items-center justify-center rounded-4xl bg-primary text-white p-2 mt-6 w-50 h-10 text-center ml-8 cursor-pointer">
              <h1>Get Started </h1>
            </div>
            <ul className="mt-4 text-smalltext space-y-4">
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> All Starter features {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Multi-account tracking {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Advanced budgeting tools {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Automated expense categorization {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Recurring invoice tracking {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Priority email support {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-primary" /> Custom financial reports {" "}
              </li>
              
            </ul>
          </div>

          <div className="border-2 border-smalltext/50 rounded-lg p-6 w-80 shadow-2xl">
            <h1 className="text-xl font-bold"> Enterprise </h1>
            <p className="text-sm text-smalltext mt-2">
             For larger businesses and finance teams
            </p>
            <p className="text-smalltext mt-2">
              {" "}
              <span className="text-6xl font-bold"> $199</span>/month
            </p>
            <div className="items-center justify-center rounded-4xl bg-black text-white p-2 mt-6 w-50 h-10 text-center ml-8 cursor-pointer">
              <h1> Contact Sales </h1>
            </div>
            <ul className="mt-4 text-smalltext space-y-4">
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Everything in Professional {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" />  Team collaboration tools  {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> API access {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Dedicated account manager {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Advanced reporting & analytics {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Multi-currency support{" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> Custom integrations  {" "}
              </li>
              <li className="flex items-center gap-2">
                {" "}
                <CircleCheck className="text-black" /> 24/7 phone support {" "}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;

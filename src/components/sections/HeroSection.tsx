import { AiOutlineThunderbolt } from "react-icons/ai";
import { RiCodeSSlashFill } from "react-icons/ri";
import { GoShieldCheck } from "react-icons/go";
import Navbar from "../Navbar";

export default function HeroSection() {
  return (
    <div className="h-screen">
      <Navbar />
      <div className="justify-center items-center text-center lg:text-5xl md:text-3xl text-xl font-semibold mt-50">
        <p>Innovating Solutions & Creating</p>
        <p className="mt-4">
          apps that Accelerate your{" "}
          <span className="bg-gradient-to-r from-cyan-800 via-green-600 to-yellow-800 inline-block text-transparent bg-clip-text">
            Growth.
          </span>
        </p>
      </div>
      <div className="justify-center items-center text-center mt-14 md:space-x-6 space-x-3 lg:text-lg text-sm">
        <button className="px-6 py-3 bg-cyan-700 text-white rounded-sm">
          Start Your Project
        </button>
        <button className="px-7 py-3 bg-slate-200 text-black outline-1 rounded-sm">
          View our Work
        </button>
      </div>
      <div className="flex justify-center items-center text-center mt-10 lg:space-x-12 md:space-x-10 space-x-4 text-slate-500 lg:text-lg text-sm">
        <span className="flex items-center justify-center md:gap-2 text-center">
          <RiCodeSSlashFill />
          Custom Delivery
        </span>
        <span className="flex items-center justify-center md:gap-2 text-center">
          <AiOutlineThunderbolt />
          Fast Delivery
        </span>
        <span className="flex items-center justify-center md:gap-2 text-center">
          <GoShieldCheck />
          Secure Solutions
        </span>
      </div>
    </div>
  );
}

import Image from "next/image";
import { LiaLaptopCodeSolid } from "react-icons/lia";

export default function Navbar() {
  return (
    <div className="drop-shadow-2xl">
      <nav className="flex justify-between items-cente text-black lg:px-44 lg:py-5 md:px-7 md:py-4 shadow-md px-4 py-3 bg-white">
        <Image src="" alt="ITlogo" height={50} width={50} />
        <div className="md:flex lg:gap-16 md:gap-8 text-lg hidden">
          <button>About</button>
          <button>Our Services</button>
          <button>Our Portfolio</button>
          <button>Blogs</button>
          <button>Contact</button>
        </div>

        <button className="bg-cyan-700 rounded-md text-white flex items-center md:px-5 px-2 gap-2">
          <LiaLaptopCodeSolid />
          Build with us
        </button>
      </nav>
    </div>
  );
}

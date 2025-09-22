import Image from "next/image";

export default function ServiceProv() {
  const list = [
    {
      image: "",
      title: "Web Development",
      desc: "Custom web applications built with modern technologies. Responsive, scalable and user-friendly solutions.",
    },
    {
      image: "",
      title: "Mobile Apps",
      desc: "Native and cross-platform mobile applications for IOS and Android with seamless user experiences.",
    },
    {
      image: "",
      title: "Database Solutions",
      desc: "Robust database architecture and management systems to handle your business data efficiently.",
    },
    {
      image: "",
      title: "Cloud Services",
      desc: "Cloud migration, deployment and management services to scale your business infrastructure.",
    },
    {
      image: "",
      title: "Graphic Designs",
      desc: "Creative graphic designs crafted with modern tools. Visually appealing, impactful, and brand-focused solutions.",
    },
    {
      image: "",
      title: "Print Soulutions",
      desc: "High-quality print solutions tailored to your needs. Durable, vibrant, and professional designs for every purpose.",
    },
  ];
  return (
    <div className="bg-slate-200 py-20">
      <div className="justify-center items-center">
        <h1 className="text-4xl font-bold flex justify-center items-center">
          Services we Provide
        </h1>
        <p className="justify-center items-center text-center mt-8 text-slate-500 text-lg">
          We offer comprehensive IT Solutions tailored to meet your business
          needs
        </p>
        <p className="justify-center items-center text-center text-slate-500 text-lg">
          and drive digital transformation.
        </p>
      </div>
      {/* cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-16 px-10">
        {list.map((item, index) => (
          <div key={index} className="px-6 py-5 rounded-xs shadow-md bg-white">
            <h2 className="font-bold text-cyan-800 mb-6">{item.title}</h2>
            <p className="text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

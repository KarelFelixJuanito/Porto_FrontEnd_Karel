import Image from 'next/image';
import Link from 'next/link';

const section = () => {
  const data = {
    name: "Karel Felix Juanito", 
    headline: "Turning Vision Into Reality With Code And Design.",
    description: "As a skilled full-stack developer, I am dedicated to turning ideas into innovative web applications. Explore my latest projects and articles, showcasing my expertise in Next.js and web development.",
    resumeLink: "/your-resume.pdf", 
    contactLink: "#contact", 
    profileImage: "/foto.png",
  };

  return (
    <section id="home" className="relative flex items-center min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12 pt-20">

        <div className="relative w-full md:w-1/2 flex justify-center order-2 md:order-1 mt-8 md:mt-0">

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] bg-gradient-to-br from-purple-200 via-indigo-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
          <div className="absolute top-[40%] left-[40%] -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] bg-gradient-to-tr from-rose-200 via-orange-200 to-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow delay-500"></div>
          
          <div className="relative z-10 p-2 bg-white rounded-full shadow-xl"> 
            <Image
              src={data.profileImage}
              alt="Profile Picture"
              width={400} 
              height={400} 
              quality={90}
              className="rounded-full object-cover w-72 h-72 sm:w-80 sm:h-80 md:w-[350px] md:h-[350px]" // Atur ukuran sesuai kebutuhan
            />
          </div>
        
        </div>

        <div className="w-full md:w-1/2 text-center md:text-left order-1 md:order-2">
            <p className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Hi, I am <span className="text-indigo-600">{data.name}</span>
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            {data.headline}
          </h1>
          <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-xl mx-auto md:mx-0">
            {data.description}
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link 
              href={data.resumeLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-900 transition-colors duration-200"
            >
              Resume
            </Link>
            <Link 
              href={data.contactLink}
              className="inline-flex items-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-10 hidden lg:block rotate-[-90deg] origin-bottom-left text-gray-400 text-sm font-medium tracking-widest uppercase">
        <span className="text-indigo-500 font-bold">UI/UX Designer</span> &bull; Web Developer 
        <span className="text-indigo-500 font-bold ml-2 px-3 py-1 bg-indigo-50 rounded-full hover:bg-indigo-100 transition-colors cursor-pointer">
          Hire Me
        </span>
      </div>
    </section>
  );
};

export default section;
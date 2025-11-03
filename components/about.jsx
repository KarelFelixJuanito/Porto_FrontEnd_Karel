
const about = () => {
  const aboutData = {
    title: "About Me",
    subtitle: "A Dedicated Full-Stack Developer",
    text1: "Halo! Nama saya Karel Felix Juanito. Saya merupakan seorang yang ingin terjun kedalam dunia kerja khususnya dalam pengembangan konsep teknologi menjadi aplikasi yang dapat berfungsi dan berguna bagi semua orang.",
    text2: "Saya selalu mencari peluang baru untuk belajar dan berkolaborasi dalam project yang mendorong ide saya kedalam sebuah aplikasi. Selain coding, saya senang memecahkan masalah kompleks dan membuat solusi yang bersih dan terstruktur.",
    skills: ["Next.js", "React", "Tailwind CSS", "Node.js", "Bootstrap", "MongoDB", "Git/GitHub"],
  };

  return (
    <section id="about" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        
        <div className="text-center mb-12">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
            {aboutData.title}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900">
            {aboutData.subtitle}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          
          <div className="md:w-3/5 space-y-6 text-lg text-gray-700 text-justify">
            <p>{aboutData.text1}</p>
            <p>{aboutData.text2}</p>
          </div>

          <div className="md:w-2/5 bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {aboutData.skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full transition-all duration-300 hover:bg-indigo-200 hover:shadow-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default about;
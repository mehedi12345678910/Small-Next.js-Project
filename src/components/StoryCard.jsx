import Link from "next/link";

export default function StoryCard({ story }) {
  // Word limit logic ko thoda safe banaya hai (in case story null ho)
  const shortStory = story?.story 
    ? story.story.split(" ").slice(0, 18).join(" ") + "..." 
    : "";

  return (
    <div className="m-4 group relative bg-white border border-slate-200 rounded-[2.5rem] p-6 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] hover:-translate-y-2 flex flex-col h-full overflow-hidden">
      
      {/* Background Decor (Optional but adds premium feel) */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div>
        {/* 1. Header Section */}
        <div className="flex justify-between items-start mb-6">
          <div className="relative">
            {/* Avatar Glow */}
            <div className="absolute inset-0 bg-blue-500 rounded-[1.5rem] blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
            <img
              src={story.image}
              alt={story.name}
              className="relative w-20 h-20 rounded-[1.5rem] object-cover ring-4 ring-white shadow-md"
            />
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              {story.experience} Exp
            </span>
          </div>
        </div>

        {/* 2. Profile Details */}
        <div className="space-y-1.5">
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
            {story.name}
          </h2>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <p className="text-sm font-semibold text-slate-500 italic">
              {story.designation}
            </p>
          </div>
          <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em]">
            {story.company}
          </p>
        </div>

        {/* 3. Story Brief */}
        <div className="mt-5 relative">
          <svg className="absolute -top-2 -left-2 w-6 h-6 text-slate-100 -z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.017C5.91243 23 5.017 22.1046 5.017 21Z" />
          </svg>
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
            "{shortStory}"
          </p>
        </div>

        {/* 4. Tags/Skills */}
        <div className="flex flex-wrap gap-2 mt-6">
          {story.skills?.slice(0, 3).map((skill, index) => (
            <span 
              key={index} 
              className="text-[10px] font-bold bg-slate-50 text-slate-500 border border-slate-100 px-3 py-1 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-colors"
            >
              #{skill.toUpperCase()}
            </span>
          ))}
        </div>
      </div>

      {/* 5. Modern Button */}
      <div className="mt-8">
        <Link
          href={`/stories/${story.id}`}
          className="group/btn relative inline-flex items-center justify-center w-full px-6 py-4 font-bold text-white transition-all duration-200 bg-slate-900 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          role="button"
        >
          <div className="absolute inset-0 w-full h-full duration-300  delay-150 bg-blue-600 opacity-0 group-hover/btn:opacity-100 rounded-2xl"></div>
          <span className="relative z-10 transition-all duration-300 group-hover/btn:pr-4">
            View Full Journey
          </span>
          <svg
            className="relative z-10 w-5 h-5 ml-2 transition-all duration-300 group-hover/btn:translate-x-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
          </svg>
        </Link>
      </div>
    </div>
  );
}
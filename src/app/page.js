export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans">

      {/* HEADER */}
      <header className="bg-slate-900 text-white px-8 py-12">
        <div className="max-w-4xl mx-auto flex items-center gap-8">
          {/* Profile Photo */}
          <img
            src="/andrew.jpg"
            alt="Andrew Bai"
            className="w-28 h-28 rounded-full object-cover object-top border-4 border-slate-600 shadow-lg flex-shrink-0"
          />
          {/* Name & Info */}
          <div>
            <h1 className="text-5xl font-bold tracking-tight mb-2">Andrew Bai</h1>
            <p className="text-slate-300 text-lg font-medium mb-4">
              Information Systems · Junior · University of South Florida
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-slate-400 text-sm">
              <a
                href="tel:8132849833"
                className="hover:text-white transition-colors"
                aria-label="Call Andrew Bai"
              >
                📞 (813) 284-9833
              </a>
              <span>✉️ andrewbai@usf.edu</span>
              <span>📍 Tampa, FL</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-8 py-10 flex flex-col gap-10">

        {/* OBJECTIVE */}
        <section aria-labelledby="objective-heading">
          <h2
            id="objective-heading"
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-200 pb-2"
          >
            Objective
          </h2>
          <p className="text-slate-700 text-base leading-relaxed">
            Detail-oriented Information Systems student at the University of South Florida
            seeking opportunities to apply analytical thinking, technical skills, and business
            knowledge in a professional setting. Passionate about leveraging data and technology
            to drive smarter decisions and streamline operations.
          </p>
        </section>

        {/* EDUCATION */}
        <section aria-labelledby="education-heading">
          <h2
            id="education-heading"
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-200 pb-2"
          >
            Education
          </h2>
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  University of South Florida
                </h3>
                <p className="text-slate-600 text-sm">
                  Bachelor of Science in Information Systems
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  Expected May 2027
                </span>
                <p className="text-xs text-slate-400 mt-1">Tampa, FL</p>
              </div>
            </div>
            <ul className="mt-3 text-slate-600 text-sm flex flex-col gap-1 list-disc list-inside">
              <li>Junior standing — on track for graduation Spring 2027</li>
              <li>Relevant coursework: Database Management, Systems Analysis, Business Analytics,
                Web Development, Networking Fundamentals</li>
            </ul>
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-200 pb-2"
          >
            Work Experience
          </h2>
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Accounting Intern</h3>
                <p className="text-slate-600 text-sm font-medium">Jin Chen CPA</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  2024 – Present
                </span>
                <p className="text-xs text-slate-400 mt-1">Tampa, FL</p>
              </div>
            </div>
            <ul className="mt-3 text-slate-600 text-sm flex flex-col gap-2 list-disc list-inside">
              <li>
                Assisted CPAs with data entry, document organization, and preparation of
                financial statements for small business clients.
              </li>
              <li>
                Utilized Excel to reconcile accounts and build simple financial models,
                improving report turnaround time.
              </li>
              <li>
                Maintained organized client records and supported audit-ready documentation
                workflows in a professional office environment.
              </li>
              <li>
                Gained hands-on exposure to tax preparation workflows and accounting software
                used in public accounting practice.
              </li>
            </ul>
          </div>
        </section>

        {/* PROJECTS */}
        <section aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-200 pb-2"
          >
            Projects
          </h2>
          <div className="flex flex-col gap-6">

            {/* Project 1 */}
            <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                <h3 className="text-base font-semibold text-slate-900">
                  Personal Resume Webpage
                </h3>
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  Next.js · Tailwind CSS
                </span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Built a fully responsive, single-page resume website using Next.js (App Router)
                and Tailwind CSS utility classes. The project demonstrates proficiency in JSX,
                semantic HTML structure, and utility-first styling without writing custom CSS.
                Hosted on GitHub and follows modern project structure conventions.
              </p>
              <ul className="mt-3 text-slate-500 text-xs flex flex-wrap gap-2">
                <li className="bg-slate-100 px-2 py-1 rounded">Next.js</li>
                <li className="bg-slate-100 px-2 py-1 rounded">React</li>
                <li className="bg-slate-100 px-2 py-1 rounded">Tailwind CSS</li>
                <li className="bg-slate-100 px-2 py-1 rounded">JavaScript</li>
                <li className="bg-slate-100 px-2 py-1 rounded">Git</li>
              </ul>
            </article>

          </div>
        </section>

        {/* SKILLS */}
        <section aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-200 pb-2"
          >
            Skills
          </h2>
          <div className="flex flex-col gap-4">

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-2">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "JavaScript", "CSS", "HTML", "SQL"].map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-900 text-white text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-2">
                Tools & Software
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Microsoft Excel", "Tableau", "Next.js", "React", "Git / GitHub"].map((tool) => (
                  <span
                    key={tool}
                    className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-2">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Attention to Detail", "Data Analysis", "Problem Solving", "Communication", "Time Management"].map((skill) => (
                  <span
                    key={skill}
                    className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-center text-xs py-6 mt-4">
        <p>© 2026 Andrew Bai · Information Systems · University of South Florida</p>
      </footer>

    </main>
  );
}
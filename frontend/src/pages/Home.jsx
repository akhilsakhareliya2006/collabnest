import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import Loading from '../components/common/Loading.jsx';
import heroImage from '../images/hero-students.jpg';
import akhilPhoto from '../images/akhil2.jpeg';
import logoImage from '../images/logo.jpg';

const Home = () => {
  const { user, loading } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 text-gray-900 dark:text-white overflow-hidden">


      {/* ================= 1️⃣ STYLISH GLASSMORPHISM NAVBAR WITH LOGO ================= */}
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95vw] max-w-6xl h-20 backdrop-blur-3xl bg-white/15 dark:bg-slate-900/15 border border-white/30 dark:border-slate-800/30 shadow-2xl rounded-3xl px-8 flex items-center justify-between hover:shadow-3xl transition-all duration-500">

        <Link to="/" className="group relative flex items-center p-2 hover:scale-105 transition-all duration-300">

          <div className="relative">
            <img
              src={logoImage}
              alt="CollabNest"
              className="w-15 h-15 lg:w-16 lg:h-16 object-contain rounded-2xl shadow-2xl border-2 border-white/60 dark:border-slate-800/60 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-all duration-500 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-2"
            />

            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-slate-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>

            <div className="absolute inset-0 rounded-3xl border-4 border-white/20 dark:border-slate-800/20 shadow-inner"></div>
          </div>

          <div className="ml-4 relative hidden lg:block">
            <span className="text-2xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-100 dark:via-blue-400 dark:to-slate-100 bg-clip-text drop-shadow-xl tracking-tight">
              CollabNest
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full group-hover:w-32 transition-all duration-700 delay-150"></div>
          </div>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">

          <button
            onClick={toggleDarkMode}
            className="p-2 md:p-3 rounded-2xl md:rounded-3xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl hover:bg-white/90 dark:hover:bg-slate-700/90 shadow-2xl border border-white/50 dark:border-slate-800/50 hover:shadow-3xl hover:scale-110 transition-all duration-400"
            title="Toggle Dark Mode"
          >
            {darkMode ? (
              <svg className="w-5 h-5 md:w-6 md:h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 md:w-6 md:h-6 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>

          <Link
            to="/login"
            className="px-4 py-2 md:px-8 md:py-4 rounded-xl md:rounded-3xl bg-white/85 dark:bg-slate-800/85 backdrop-blur-3xl border-2 border-dashed border-blue-900 hover:border-blue-900 text-sm md:text-base font-semibold text-slate-900 dark:text-slate-100 shadow-xl hover:shadow-2xl hover:bg-white/95 dark:hover:bg-slate-700/95 hover:-translate-y-1 transition-all duration-500"          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="group relative px-4 py-2 md:px-12 md:py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-700 text-white font-bold text-sm md:text-lg rounded-xl md:rounded-3xl shadow-2xl hover:shadow-3xl ring-2 md:ring-4 ring-blue-500/40 hover:ring-blue-400/60 hover:from-blue-700 hover:via-indigo-700 hover:to-slate-800 hover:scale-[1.05] transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Start
              <svg className="w-4 h-4 md:w-5 md:h-5 ml-1 md:ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>

            <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-white/20 -skew-x-12 transform -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-1000"></div>
          </Link>
        </div>
      </nav>



      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-44 pb-24 px-8">

        {/* Subtle Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-blue-50/20 dark:from-slate-950/70 dark:to-slate-900/50"></div>

        {/* Small Floating Shapes */}
        <div className="absolute w-64 h-64 bg-blue-400/10 rounded-full blur-xl top-32 left-12 opacity-40"></div>
        <div className="absolute w-48 h-48 bg-indigo-400/10 rounded-full blur-xl bottom-32 right-16 opacity-30"></div>

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE - Small Clean Text */}
          <div className="space-y-6 lg:space-y-8">

            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Build Projects.
              <br />
              <span className="bg-blue-900/100 from-blue-600 via-indigo-600 to-slate-700 bg-clip-text text-transparent mt-3 block">
                Collaborate Professionally.
              </span>
            </h1>

            <p className="text-justify text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              <span className="uppercase text-black font-bold">CollabNest</span> empowers students and faculty to collaborate seamlessly on projects and internships, enabling efficient teamwork, real-time communication, and structured progress tracking in one unified platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                to="/register"
                className="px-6 py-3 md:px-8 md:py-4 bg-blue-900/100 from-blue-600 to-indigo-600 text-white font-semibold text-base md:text-lg rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center"
              >
                Get Started Free
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 md:px-8 md:py-4 border-2 border-dashed border-blue-900 rounded-3xl bg-white/80 dark:bg-slate-800/60 backdrop-blur-xl font-semibold text-base md:text-lg text-center hover:shadow-xl hover:-translate-y-1 hover:border-blue-700 transition-all duration-300"              >
                View Platform
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - Clean Image */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-slate-500/10 rounded-3xl blur-xl"></div>
              <img
                src={heroImage}
                alt="Students collaborating"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[350px] lg:h-[450px] border-4 border-white/90 dark:border-slate-800/80 transition-transform duration-500 group-hover:scale-105"
              />

            </div>
          </div>
        </div>
      </section>




      {/* ================= STATS SECTION ================= */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
          <div>
            <h3 className="text-4xl font-bold text-blue-900">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Active Students</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-900">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Live Projects</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-900">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Faculty Mentors</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-900">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Completion Rate</p>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Everything You Need to Collaborate
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 shadow-xl hover:scale-105 transition">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Chat</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Communicate instantly with your teammates.
              </p>
            </div>

            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 shadow-xl hover:scale-105 transition">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="text-xl font-semibold mb-2">Milestone Tracking</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Set goals and track project progress easily.
              </p>
            </div>

            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 shadow-xl hover:scale-105 transition">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Smart Skill Matching</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Find projects that match your skills automatically.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-white dark:bg-gray-900 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-2">1️⃣ Create Profile</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sign up and showcase your skills and interests.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">2️⃣ Join a Project</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Browse or apply to internships and research projects.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">3️⃣ Collaborate</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Work together using chat and milestone tracking.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ================= MADE BY SECTION ================= */}
      <section className="py-24 bg-white dark:bg-gray-900 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE - IMAGE */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary-600 to-pink-500 rounded-full blur opacity-30"></div>
              <img
                src={akhilPhoto}
                alt="Akhil Sakhareliya"
                className="relative w-64 h-64 object-cover rounded-full shadow-2xl border-4 border-white dark:border-gray-800"
              />
            </div>
          </div>

          {/* RIGHT SIDE - TEXT */}
          <div>
            <h2 className="text-4xl font-bold mb-4">
              Built with Passion by
              <span className="block bg-gradient-to-r from-primary-600 to-pink-500 bg-clip-text text-transparent">
                Akhil Sakhareliya
              </span>
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed max-w-2xl text-justify">
              I am a <span className="font-medium text-blue-900">MERN stack developer</span> skilled in building scalable web applications with
              <span className="underline decoration-dotted decoration-green-500 underline-offset-4"> MongoDB</span>,
              <span className="underline decoration-dotted decoration-gray-500 underline-offset-4"> Express.js</span>,
              <span className="underline decoration-dotted decoration-blue-500 underline-offset-4"> React</span>, and
              <span className="underline decoration-dotted decoration-green-600 underline-offset-4"> Node.js</span>.

              I specialize in designing
              <span className="underline decoration-dotted decoration-purple-500 underline-offset-4"> APIs</span>, managing databases, and creating
              <span className="underline decoration-dotted decoration-pink-500 underline-offset-4"> responsive front-end interfaces</span>.

              With a focus on clean, maintainable code, I enjoy
              <span className="underline decoration-dotted decoration-indigo-500 underline-offset-4"> solving complex problems</span>, collaborating with teams, and continuously learning new technologies.
            </p>

            <div className="flex space-x-4">
              <a
                href="https://github.com/akhilsakhareliya2006"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg border-2 border-dashed  border-indigo-900 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/akhil-sakhareliya-a3a66b297?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg bg-blue-900/100 text-white hover:bg-primary-700 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

        </div>
      </section>



      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

          <div>
            <h3 className="text-white text-xl font-bold mb-4">CollabNest</h3>
            <p>Empowering student collaboration and internships.</p>
          </div>

          <div>
            <h4 className="text-white mb-3">Platform</h4>
            <ul className="space-y-2">
              <li>Projects</li>
              <li>Internships</li>
              <li>Features</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3">Company</h4>
            <ul className="space-y-2">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3">Legal</h4>
            <ul className="space-y-2">
              <li>Privacy</li>
              <li>Terms</li>
            </ul>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Home;
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import Loading from '../components/common/Loading.jsx';
import heroImage from '../images/hero-students.jpg';
import akhilPhoto from '../images/akhil2.jpeg';

const Home = () => {
  const { user, loading } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 text-gray-900 dark:text-white overflow-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700 h-16">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-primary-600 to-pink-500 bg-clip-text text-transparent">
            CollabNest
          </Link>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            <Link to="/login" className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              Login
            </Link>

            <Link to="/register" className="px-5 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 shadow-lg transition">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-24 px-6">

        {/* Background blur shapes */}
        <div className="absolute w-72 h-72 bg-primary-400 rounded-full blur-3xl opacity-30 top-20 left-10"></div>
        <div className="absolute w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Build Projects.
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-pink-500 bg-clip-text text-transparent">
                Collaborate Smarter.
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
              CollabNest connects students and faculty to work on real-world
              internships and academic projects — all in one smart platform.
            </p>

            <div className="mt-8 flex space-x-4">
              <Link
                to="/register"
                className="px-8 py-3 rounded-xl bg-primary-600 text-white text-lg shadow-xl hover:bg-primary-700 transition"
              >
                Get Started Free
              </Link>

              <Link
                to="/login"
                className="px-8 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Explore Platform
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - REAL IMAGE */}
          <div className="hidden md:block relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary-500 to-pink-500 rounded-3xl blur opacity-20"></div>

            <img
              src={heroImage}
              alt="Students collaborating on project"
              className="relative rounded-3xl shadow-2xl object-cover w-full h-[400px]"
            />
          </div>

        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
          <div>
            <h3 className="text-4xl font-bold text-primary-600">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Active Students</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary-600">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Live Projects</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary-600">0+</h3>
            <p className="text-gray-600 dark:text-gray-400">Faculty Mentors</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary-600">0+</h3>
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

      {/* ================= CTA ================= */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-pink-600 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Collaboration Journey?
        </h2>
        <Link to="/register" className="bg-white text-primary-600 px-10 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
          Create Your Free Account
        </Link>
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

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Full-stack MERN developer passionate about building real-world
              internship and collaboration platforms for students.
              CollabNest is designed to bridge the gap between learning and
              practical experience.
            </p>

            <div className="flex space-x-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition"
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

// import { ArrowRight, Code2, Laptop, GraduationCap, Menu } from "lucide-react";

// const courses = [
//   {
//     title: "Java Full Stack Development",
//     description: "Learn Java, Spring Boot, React and build real-world applications.",
//     icon: Code2,
//   },
//   {
//     title: "Python Development",
//     description: "Master Python programming, automation and backend development.",
//     icon: Laptop,
//   },
//   {
//     title: "DevOps & AWS",
//     description: "Learn cloud infrastructure, CI/CD and deployment practices.",
//     icon: GraduationCap,
//   },
// ];

// function App() {
//   return (
//     <div className="min-h-screen bg-white text-slate-900">
//       {/* Navbar */}
//       <nav className="flex items-center justify-between px-6 py-5 lg:px-20">
//         <a href="/" className="text-2xl font-bold text-blue-700">
//           PB DreamTech
//         </a>

//         <div className="hidden items-center gap-8 md:flex">
//           <a href="#home" className="hover:text-blue-700">Home</a>
//           <a href="#courses" className="hover:text-blue-700">Courses</a>
//           <a href="#services" className="hover:text-blue-700">Services</a>
//           <a href="#about" className="hover:text-blue-700">About</a>
//           <a href="#contact" className="hover:text-blue-700">Contact</a>
//         </div>

//         <a
//           href="#contact"
//           className="hidden rounded-lg bg-blue-700 px-5 py-3 text-white hover:bg-blue-800 md:block"
//         >
//           Enquire Now
//         </a>

//         <button className="md:hidden" aria-label="Open menu">
//           <Menu />
//         </button>
//       </nav>

//       {/* Hero */}
//       <section
//         id="home"
//         className="grid items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-20 lg:py-28"
//       >
//         <div>
//           <span className="mb-6 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
//             Learn. Build. Grow.
//           </span>

//           <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
//             Build Your Future
//             <span className="block text-blue-700">With Technology</span>
//           </h1>

//           <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
//             Learn industry-relevant skills, build real-world projects and
//             prepare for your next career opportunity with PB DreamTech.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-4">
//             <a
//               href="#courses"
//               className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-medium text-white hover:bg-blue-800"
//             >
//               Explore Courses <ArrowRight size={18} />
//             </a>

//             <a
//               href="#contact"
//               className="rounded-lg border border-slate-300 px-6 py-3 font-medium hover:border-blue-700 hover:text-blue-700"
//             >
//               Contact Us
//             </a>
//           </div>

//           <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
//             <span>✓ Online & Offline Training</span>
//             <span>✓ Practical Learning</span>
//             <span>✓ Industry-Relevant Skills</span>
//           </div>
//         </div>

//         <div className="relative rounded-3xl bg-slate-900 p-8 text-white shadow-2xl lg:p-12">
//           <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-600/30 blur-2xl" />

//           <div className="relative">
//             <div className="mb-8 flex items-center gap-3">
//               <div className="rounded-xl bg-blue-600 p-3">
//                 <Code2 size={28} />
//               </div>
//               <div>
//                 <p className="font-semibold">Your Learning Journey</p>
//                 <p className="text-sm text-slate-400">Start building today</p>
//               </div>
//             </div>

//             {["Learn the fundamentals", "Build practical projects", "Develop industry skills", "Prepare for your career"].map(
//               (item, index) => (
//                 <div
//                   key={item}
//                   className="mb-4 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
//                 >
//                   <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm">
//                     {index + 1}
//                   </span>
//                   {item}
//                 </div>
//               )
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Courses */}
//       <section id="courses" className="bg-slate-50 px-6 py-20 lg:px-20">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-12 text-center">
//             <p className="font-semibold text-blue-700">OUR COURSES</p>
//             <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
//               Learn Skills That Matter
//             </h2>
//             <p className="mt-4 text-slate-600">
//               Explore our training programs and start your learning journey.
//             </p>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {courses.map((course) => {
//               const Icon = course.icon;

//               return (
//                 <article
//                   key={course.title}
//                   className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
//                 >
//                   <div className="mb-6 inline-flex rounded-xl bg-blue-50 p-4 text-blue-700">
//                     <Icon size={28} />
//                   </div>

//                   <h3 className="text-xl font-bold">{course.title}</h3>
//                   <p className="mt-4 leading-7 text-slate-600">
//                     {course.description}
//                   </p>

//                   <a
//                     href="#contact"
//                     className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700"
//                   >
//                     Enquire Now <ArrowRight size={16} />
//                   </a>
//                 </article>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* About */}
//       <section id="about" className="px-6 py-20 lg:px-20">
//         <div className="mx-auto max-w-4xl text-center">
//           <p className="font-semibold text-blue-700">ABOUT PB DREAMTECH</p>
//           <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
//             Learn Through Practical Experience
//           </h2>
//           <p className="mt-6 text-lg leading-8 text-slate-600">
//             We focus on helping students and professionals develop practical
//             technology skills through structured training, hands-on projects
//             and career-oriented learning.
//           </p>
//         </div>
//       </section>

//       {/* Services */}
//       <section id="services" className="bg-slate-50 px-6 py-20 lg:px-20">
//         <div className="mx-auto max-w-7xl text-center">
//           <p className="font-semibold text-blue-700">OUR SERVICES</p>
//           <h2 className="mt-3 text-3xl font-bold">Technology Solutions</h2>
//           <p className="mt-4 text-slate-600">
//             Explore our technology services and professional training offerings.
//           </p>
//         </div>
//       </section>

//       {/* Contact */}

// {/* Contact */}
// <section id="contact" className="bg-slate-50 px-6 py-20 lg:px-20">
//   <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">

//     <div>
//       <p className="font-semibold text-blue-700">GET IN TOUCH</p>

//       <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
//         Let's Start Your Learning Journey
//       </h2>

//       <p className="mt-6 leading-8 text-slate-600">
//         Interested in our courses or services?
//         Submit your details and our team will contact you.
//       </p>
//     </div>

//     <form
//       className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
//       onSubmit={(e) => e.preventDefault()}
//     >
//       <div>
//         <label className="mb-2 block text-sm font-medium">
//           Full Name *
//         </label>

//         <input
//           type="text"
//           required
//           placeholder="Enter your full name"
//           className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
//         />
//       </div>

//       <div>
//         <label className="mb-2 block text-sm font-medium">
//           Mobile Number *
//         </label>

//         <input
//           type="tel"
//           required
//           placeholder="Enter your mobile number"
//           className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
//         />
//       </div>

//       <div>
//         <label className="mb-2 block text-sm font-medium">
//           Email Address
//         </label>

//         <input
//           type="email"
//           placeholder="Enter your email"
//           className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
//         />
//       </div>

//       <div>
//         <label className="mb-2 block text-sm font-medium">
//           Interested In *
//         </label>

//         <select
//           required
//           defaultValue=""
//           className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
//         >
//           <option value="" disabled>
//             Select your interest
//           </option>
//           <option>Java Full Stack Development</option>
//           <option>Python Development</option>
//           <option>DevOps & AWS</option>
//           <option>Software Development Services</option>
//           <option>Other</option>
//         </select>
//       </div>

//       <div>
//         <label className="mb-2 block text-sm font-medium">
//           Message
//         </label>

//         <textarea
//           rows="4"
//           placeholder="Tell us what you're looking for..."
//           className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
//         />
//       </div>

//       <button
//         type="submit"
//         className="w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
//       >
//         Submit Enquiry
//       </button>

//       <p className="text-xs text-slate-500">
//         By submitting, you agree to be contacted regarding your enquiry.
//       </p>
//     </form>

//   </div>
// </section>


//       {/* Footer */}
//       <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500">
//         © {new Date().getFullYear()} PB DreamTech. All rights reserved.
//       </footer>
//     </div>
//   );
// }

// export default App;



import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import CourseDetails from "./pages/CourseDetails";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
      </Route>
    </Routes>
  );
}

import React, { useState } from "react";

const coursesData = [
  {
    id: 1,
    title: "React Basics",
    price: 499,
    description:
      "Learn React fundamentals including components, props, state, and hooks to build interactive modern web applications easily.",
    image: "https://www.patterns.dev/img/reactjs/react-logo@3x.svg",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    price: 399,
    description:
      "Master JavaScript core concepts like variables, loops, functions, and DOM manipulation for powerful web development skills.",
    image: "https://bairesdev.mo.cloudinary.net/blog/2023/08/What-Is-JavaScript-Used-For.jpg",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 3,
    title: "HTML & CSS",
    price: 299,
    description:
      "Understand HTML structure and CSS styling to design responsive, attractive, and functional websites for various devices.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgZ-XNf77w59wHsEbbc-xFCukxy2uoeWJbJg&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 4,
    title: "Node.js Fundamentals",
    price: 549,
    description:
      "Learn server-side programming with Node.js to build scalable, high-performance backend services using JavaScript efficiently.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw0uM3M25tDITF6GSHpe8TyNDGPKujgzWXkg&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 5,
    title: "Express.js",
    price: 399,
    description:
      "Build fast backend applications using Express.js framework, with routing, middleware, and REST API integration skills.",
    image: "https://blog.logrocket.com/wp-content/uploads/2020/12/express-middlewares-complete-guide.png",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 6,
    title: "MongoDB Basics",
    price: 349,
    description:
      "Learn to store, query, and manage data using MongoDB NoSQL database for modern web applications.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTq7NhS34vHRoyhJB5SwOcs5OA6Y3xlaj6OA&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 7,
    title: "Fullstack MERN",
    price: 799,
    description:
      "Combine MongoDB, Express, React, and Node to build full-stack dynamic, database-driven web applications.",
    image: "https://nxtwave.imgix.net/ccbp-website/Blogs/home/mern-stack-full-form-featured-image.jpg?auto=format,compress&q=80",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 8,
    title: "Redux Toolkit",
    price: 399,
    description:
      "Manage complex application state with Redux Toolkit for efficient, predictable, and scalable React applications.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFhSMxqXk1pEXBRyotNJ3NEazg3V_oriRFog&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 9,
    title: "Next.js",
    price: 499,
    description:
      "Learn server-side rendering, static generation, and routing in Next.js for fast, SEO-friendly React apps.",
    image: "https://images.ctfassets.net/23aumh6u8s0i/6pjUKboBuFLvCKkE3esaFA/5f2101d6d2add5c615db5e98a553fc44/nextjs.jpeg",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 10,
    title: "TypeScript",
    price: 399,
    description:
      "Enhance JavaScript development with static typing and interfaces using TypeScript for safer, more reliable code.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFckEe71y5I2ww3OwN7ZEpJ1ZzL7hnOy5Q9A&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 11,
    title: "Python Basics",
    price: 349,
    description:
      "Get started with Python programming, covering variables, loops, functions, and basic problem-solving skills.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKSkjA64ptIZHXfiI4AA-6w2U-_d5t1h2ojQ&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 12,
    title: "Django Framework",
    price: 449,
    description:
      "Build secure, scalable web applications using Python's Django framework with ORM, routing, and authentication.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8IWqJrMF6AGTktiXBIo-zEmdAuqKxdG_SWg&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 13,
    title: "React Native",
    price: 599,
    description:
      "Create cross-platform mobile apps with React Native, combining React knowledge with native mobile features.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLHB1_-Ghe-QWTn6_v5ZmbqxdrBV7S5mn0Yw&s",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 14,
    title: "Tailwind CSS",
    price: 299,
    description:
      "Design responsive, modern UI using utility-first Tailwind CSS framework for rapid, clean development.",
    image: "https://miro.medium.com/v2/resize:fit:1400/1*_6ooq0R60ba3UT5c-QVemA.png",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 15,
    title: "Git & GitHub",
    price: 349,
    description:
      "Master version control with Git and GitHub, including branching, merging, and collaborative workflows.",
    image: "https://media2.dev.to/dynamic/image/width=1280,height=720,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fm79oa15f1d731833o7nc.jpg",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

const Courses = () => {
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [buyingCourse, setBuyingCourse] = useState(null);
  const [upiId, setUpiId] = useState("");

  const toggleExpand = (id) => {
    setExpandedCourse(expandedCourse === id ? null : id);
  };

  const handleBuyClick = (id) => {
    setBuyingCourse(buyingCourse === id ? null : id);
  };

  const handleFinalBuy = (courseTitle) => {
    if (!upiId) {
      alert("Please enter your UPI ID");
      return;
    }
    alert(`You have purchased ${courseTitle} using UPI ID: ${upiId}`);
    setUpiId("");
    setBuyingCourse(null);
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-6 overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 bg-clip-text text-transparent">
          Our Popular Courses
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <div
              key={course.id}
              className="bg-white/30 dark:bg-gray-800/40 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden border border-white/20 dark:border-gray-700 transition-transform transform hover:scale-105"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {course.title}
                </h2>
                {/* Price in black */}
                <p className="text-black font-semibold mt-1">₹{course.price}</p>

                {/* Animated Description */}
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    expandedCourse === course.id ? "max-h-40 mt-3" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-800 dark:text-gray-300">
                    {course.description}
                  </p>
                </div>

                {/* Video shown only when expanded */}
                {expandedCourse === course.id && (
                  <video
                    src={course.video}
                    controls
                    autoPlay
                    className="w-full rounded-md mt-3"
                  />
                )}

                {/* Buy UPI input */}
                {buyingCourse === course.id && (
                  <div className="mt-4 space-y-3">
                    <input
                      type="text"
                      placeholder="Enter your UPI ID"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                      onClick={() => handleFinalBuy(course.title)}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full w-full transition-all duration-300"
                    >
                      Buy Now
                    </button>
                  </div>
                )}

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => handleBuyClick(course.id)}
                    className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                  >
                    {buyingCourse === course.id ? "Cancel" : "Buy"}
                  </button>
                  <button
                    onClick={() => toggleExpand(course.id)}
                    className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                  >
                    {expandedCourse === course.id ? "Hide" : "View Course"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;

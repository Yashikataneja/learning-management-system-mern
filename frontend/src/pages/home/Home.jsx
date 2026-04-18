// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./home.css";
// import Testimonials from "../../components/testimonials/Testimonials";

// const Home = () => {
//   const navigate = useNavigate();
//   return (
//     <div>
//       <div className="home">
//         <div className="home-content">
//           <h1>Welcome to our E-learning Platform</h1>
//           <p>Learn, Grow, Excel</p>
//           <button onClick={() => navigate("/courses")} className="common-btn">
//             Get Started
//           </button>
//         </div>
//       </div>
//       <Testimonials />
//     </div>
//   );
// };

// export default Home;



import React from "react";
import { useNavigate } from "react-router-dom";
import Testimonials from "../../components/testimonials/Testimonials";
import { motion } from "framer-motion";
import "./home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Learn Without Limits</h1>
          <p>Explore 1000+ courses to level up your career and skills</p>
          <button onClick={() => navigate("/courses")} className="common-btn">
            Browse Courses
          </button>
        </motion.div>
      </section>

      {/* Platform Stats */}
      <section className="stats">
        <div className="stat-card">
          <h2>100K+</h2>
          <p>Students Enrolled</p>
        </div>
        <div className="stat-card">
          <h2>500+</h2>
          <p>Courses Available</p>
        </div>
        <div className="stat-card">
          <h2>4.8⭐</h2>
          <p>Average Rating</p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Top Categories</h2>
        <div className="category-grid">
          <div className="category-card">Web Development</div>
          <div className="category-card">Data Science</div>
          <div className="category-card">Business</div>
          <div className="category-card">Design</div>
          <div className="category-card">Marketing</div>
          <div className="category-card">Photography</div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <motion.div className="step" whileHover={{ scale: 1.05 }}>
            <span>1</span>
            <h4>Create Account</h4>
            <p>Sign up easily in seconds and start your journey.</p>
          </motion.div>
          <motion.div className="step" whileHover={{ scale: 1.05 }}>
            <span>2</span>
            <h4>Choose Course</h4>
            <p>Select from a wide range of topics tailored to your needs.</p>
          </motion.div>
          <motion.div className="step" whileHover={{ scale: 1.05 }}>
            <span>3</span>
            <h4>Start Learning</h4>
            <p>Watch videos, take quizzes, and track your progress.</p>
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-courses">
        <h2>Popular Courses</h2>
        <div className="course-cards">
          <motion.div className="course-card" whileHover={{ scale: 1.05 }}>
            <h4>Full Stack Web Dev</h4>
            <p>HTML, CSS, JS, React, Node</p>
          </motion.div>
          <motion.div className="course-card" whileHover={{ scale: 1.05 }}>
            <h4>Python for AI</h4>
            <p>Learn Python + Machine Learning</p>
          </motion.div>
          <motion.div className="course-card" whileHover={{ scale: 1.05 }}>
            <h4>Graphic Design Mastery</h4>
            <p>Photoshop, Illustrator, Figma</p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to Level Up?</h2>
        <p>Join thousands of learners transforming their futures.</p>
        <button onClick={() => navigate("/signup")} className="common-btn">
          Join Now
        </button>
      </section>

      {/* Footer */}
      {/* <footer className="footer">
        <p>© 2025 LMS Platform • All rights reserved</p>
      </footer> */}
    </div>
  );
};

export default Home;

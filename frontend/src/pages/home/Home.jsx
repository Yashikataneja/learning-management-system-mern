import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Testimonials from "../../components/testimonials/Testimonials";
import { UserData } from "../../context/UserContext";
import "./home.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerWrap = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const Home = () => {
  const navigate = useNavigate();
  const { isAuth } = UserData();

  const highlights = [
    { value: "120K+", label: "active learners" },
    { value: "850+", label: "expert-led courses" },
    { value: "94%", label: "completion satisfaction" },
  ];

  const categories = [
    "AI & Machine Learning",
    "Web Development",
    "Data Analytics",
    "UI/UX Design",
    "Digital Marketing",
    "Business Strategy",
    "Cloud Computing",
    "Photography",
  ];

  const features = [
    {
      title: "Personalized Learning Paths",
      text: "Guide learners with structured roadmaps, milestones, and adaptive course recommendations.",
    },
    {
      title: "Live Classes & Recordings",
      text: "Blend scheduled sessions, replayable content, and downloadable class resources in one place.",
    },
    {
      title: "Assignments & Assessments",
      text: "Deliver quizzes, projects, instant grading, and progress insights that keep learners on track.",
    },
    {
      title: "Certificates & Career Prep",
      text: "Reward completion with certificates, portfolio-ready work, and job-focused learning outcomes.",
    },
  ];

  const workflow = [
    {
      step: "01",
      title: "Sign Up Fast",
      text: "Create a learner account, choose your goals, and unlock a dashboard tailored to you.",
    },
    {
      step: "02",
      title: "Build Your Path",
      text: "Pick guided tracks, save favorites, and receive smart recommendations based on your interests.",
    },
    {
      step: "03",
      title: "Learn With Momentum",
      text: "Join live sessions, submit assignments, earn badges, and monitor weekly growth.",
    },
  ];

  const courses = [
    {
      title: "Full Stack Development Bootcamp",
      tag: "Best Seller",
      meta: "React, Node, MongoDB, Deployments",
    },
    {
      title: "Prompt Engineering for AI Apps",
      tag: "Trending",
      meta: "LLMs, Workflows, Automation, Use Cases",
    },
    {
      title: "Product Design System Masterclass",
      tag: "New",
      meta: "Figma, UX Research, Components, Prototyping",
    },
  ];

  const benefits = [
    "Student dashboard with streaks and progress analytics",
    "Mentor support, discussion spaces, and peer community",
    "Mobile-friendly lessons for learning anywhere",
    "Curated tracks for beginners, teams, and professionals",
  ];

  return (
    <div className="homepage">

      <section className="hero">
        <div className="hero-blobs">
          <span className="hero-blob hero-blob-1" />
          <span className="hero-blob hero-blob-2" />
          <span className="hero-grid" />
        </div>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerWrap}
        >
          <motion.span className="hero-badge" variants={fadeUp}>
            Smart LMS Experience for Ambitious Learners
          </motion.span>

          <motion.h1 variants={fadeUp}>
            Learn with clarity,
            <span className="hero-gradient-text"> grow with confidence.</span>
          </motion.h1>

          <motion.p variants={fadeUp}>
            A modern learning platform with live classes, guided pathways,
            hands-on projects, progress tracking, and community-led support.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <button
              onClick={() => navigate("/courses")}
              className="common-btn hero-btn-primary"
            >
              Explore Courses
            </button>
            <button
              onClick={() => navigate("/register")}
              className="hero-btn-ghost"
            >
              Book a Demo
            </button>
          </motion.div>

          <motion.div className="hero-micro-stats" variants={fadeUp}>
            <div>
              <strong>4.9/5</strong>
              <span>learner rating</span>
            </div>
            <div>
              <strong>1,500+</strong>
              <span>hours of content</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>support access</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, x: 40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="hero-panel-top">
            <div>
              <p className="eyebrow">Weekly Progress</p>
              <h3>Frontend Career Track</h3>
            </div>
            <span className="status-pill">Live Cohort</span>
          </div>

          <div className="progress-card">
            <div className="progress-labels">
              <span>Course completion</span>
              <strong>78%</strong>
            </div>
            <div className="progress-track">
              <motion.span
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ duration: 1.2, delay: 0.4 }}
              />
            </div>
          </div>

          <div className="panel-grid">
            <div className="panel-tile">
              <strong>12</strong>
              <span>projects completed</span>
            </div>
            <div className="panel-tile">
              <strong>08</strong>
              <span>mentor sessions</span>
            </div>
            <div className="panel-tile">
              <strong>16</strong>
              <span>badges unlocked</span>
            </div>
            <div className="panel-tile">
              <strong>03</strong>
              <span>certificates earned</span>
            </div>
          </div>

          <motion.div
            className="floating-note floating-note-left"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.4, repeat: Infinity }}
          >
            <span className="note-dot" />
            AI Study Assistant Enabled
          </motion.div>

          <motion.div
            className="floating-note floating-note-right"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.8, repeat: Infinity }}
          >
            +32% faster weekly consistency
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        className="stats-band"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerWrap}
      >
        {highlights.map((item) => (
          <motion.div key={item.label} className="stat-card" variants={fadeUp}>
            <h2>{item.value}</h2>
            <p>{item.label}</p>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        className="trust-strip"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <p>Trusted by learners preparing for top roles in tech, business, and design</p>
        <div className="trust-logos">
          <span>Google-ready paths</span>
          <span>Startup-focused skills</span>
          <span>Industry mentors</span>
          <span>Certificate programs</span>
        </div>
      </motion.section>

      <motion.section
        className="features-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerWrap}
      >
        <div className="section-heading">
          <span className="section-tag">Platform Features</span>
          <h2>Everything a modern LMS should offer</h2>
          <p>Built for immersive learning journeys, not just course listings.</p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              className="feature-card"
              variants={fadeUp}
              whileHover={{ y: -8 }}
            >
              <div className="feature-icon" />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="categories-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={staggerWrap}
      >
        <div className="section-heading">
          <span className="section-tag">Explore Tracks</span>
          <h2>Choose from high-impact learning categories</h2>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <motion.div
              key={category}
              className="category-card"
              variants={fadeUp}
              whileHover={{ scale: 1.03, rotate: -1 }}
            >
              {category}
            </motion.div>
          ))}
        </div>
      </motion.section>

      <section className="experience-section">
        <motion.div
          className="experience-copy"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-tag">Why Learners Stay</span>
          <h2>Designed to feel focused, motivating, and rewarding</h2>
          <p>
            From streak-based progress to guided next steps, every part of the
            experience encourages consistent learning and visible growth.
          </p>

          <div className="benefit-list">
            {benefits.map((benefit) => (
              <div key={benefit} className="benefit-item">
                <span className="benefit-check">+</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="experience-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="experience-card-top">
            <span className="section-tag muted-tag">Learner Snapshot</span>
            <h3>Performance Dashboard</h3>
          </div>

          <div className="dashboard-bars">
            <div>
              <span>Course progress</span>
              <div className="mini-bar">
                <span style={{ width: "86%" }} />
              </div>
            </div>
            <div>
              <span>Assignment score</span>
              <div className="mini-bar">
                <span style={{ width: "92%" }} />
              </div>
            </div>
            <div>
              <span>Weekly consistency</span>
              <div className="mini-bar">
                <span style={{ width: "74%" }} />
              </div>
            </div>
          </div>

          <div className="dashboard-callout">
            <strong>Next milestone:</strong>
            <p>Complete 2 lessons and 1 quiz to unlock your certificate review.</p>
          </div>
        </motion.div>
      </section>

      <motion.section
        className="workflow-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={staggerWrap}
      >
        <div className="section-heading">
          <span className="section-tag">How It Works</span>
          <h2>A smoother journey from signup to mastery</h2>
        </div>

        <div className="workflow-grid">
          {workflow.map((item) => (
            <motion.div
              key={item.step}
              className="workflow-card"
              variants={fadeUp}
              whileHover={{ y: -10 }}
            >
              <span className="workflow-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="featured-courses"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerWrap}
      >
        <div className="section-heading">
          <span className="section-tag">Popular Programs</span>
          <h2>Launch skills that employers actually value</h2>
        </div>

        <div className="course-cards">
          {courses.map((course) => (
            <motion.article
              key={course.title}
              className="course-card"
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <span className="course-tag">{course.tag}</span>
              <h3>{course.title}</h3>
              <p>{course.meta}</p>
              <button
                type="button"
                className="course-link"
                onClick={() => navigate("/courses")}
              >
                View Program
              </button>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="community-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="community-copy">
          <span className="section-tag">Community & Mentoring</span>
          <h2>Learn with peers, mentors, and real accountability</h2>
          <p>
            Great learning platforms are social. Join communities, attend office
            hours, and get feedback that keeps your progress moving.
          </p>
        </div>

        <div className="community-cards">
          <div className="community-card">
            <strong>Weekly mentor sessions</strong>
            <p>Live Q&A, code reviews, and roadmap support from instructors.</p>
          </div>
          <div className="community-card">
            <strong>Study groups</strong>
            <p>Join accountability circles, sprints, and focused discussion rooms.</p>
          </div>
          <div className="community-card">
            <strong>Career guidance</strong>
            <p>Resume clinics, interview prep, and project portfolio showcases.</p>
          </div>
        </div>
      </motion.section>

      <Testimonials />

      <motion.section
        className="cta"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="cta-glow" />
        <span className="section-tag section-tag-light">Start Today</span>
        <h2>Ready to upgrade your learning experience?</h2>
        <p>
          Join a modern LMS built to help learners stay engaged, complete more,
          and grow faster.
        </p>
        <div className="cta-actions">
          <button
            onClick={() => navigate("/register")}
            className="common-btn cta-primary"
          >
            Join Now
          </button>
          <button
            onClick={() => navigate("/courses")}
            className="cta-secondary"
          >
            Browse Catalog
          </button>
        </div>
      </motion.section>

    </div>
  );
};

export default Home;

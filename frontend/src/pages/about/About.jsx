import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import studentImage from "../../assets/student.jpg";
import onlineClassImage from "../../assets/online-class.jpg";
import "./about.css";

const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: i * 0.13, ease: "easeOut" },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Reveal = ({ children, className, delay = 0, dir = "up" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const variants = dir === "left" ? fadeLeft : dir === "right" ? fadeRight : fadeUp;
  return (
    <motion.div ref={ref} className={className}
      initial="hidden" animate={inView ? "visible" : "hidden"}
      custom={delay} variants={variants}
    >
      {children}
    </motion.div>
  );
};

const stats = [
  { value: "120K+", label: "Active Learners",    icon: "🎓" },
  { value: "850+",  label: "Expert Courses",     icon: "📚" },
  { value: "200+",  label: "Top Instructors",    icon: "🧑‍🏫" },
  { value: "4.9★",  label: "Average Rating",     icon: "⭐" },
];

const values = [
  { icon: "🚀", title: "Innovation",    desc: "We constantly evolve with cutting-edge technology to deliver the best learning experience." },
  { icon: "🤝", title: "Community",     desc: "A vibrant, inclusive space where learners and instructors grow and thrive together." },
  { icon: "🔒", title: "Trust",         desc: "Enterprise-grade security protects your data and privacy at every step." },
  { icon: "🌍", title: "Accessibility", desc: "Quality education for everyone — regardless of location, background, or budget." },
];

const timeline = [
  { year: "2020", title: "Platform Founded",     desc: "Started with a vision to democratize online education for everyone." },
  { year: "2021", title: "10,000 Students",      desc: "Reached our first major milestone with learners across 30 countries." },
  { year: "2022", title: "500 Courses Launched", desc: "Expanded our catalog with industry-leading expert instructors." },
  { year: "2023", title: "Mobile App Released",  desc: "Brought learning to your pocket with our iOS & Android apps." },
  { year: "2024", title: "120K+ Learners",       desc: "A global community of passionate learners transforming their careers." },
];

const team = [
  { name: "Aryan Sharma",  role: "Founder & CEO",      emoji: "👨‍💼" },
  { name: "Priya Mehta",   role: "Head of Curriculum", emoji: "👩‍🏫" },
  { name: "Rahul Verma",   role: "Lead Engineer",      emoji: "👨‍💻" },
  { name: "Sneha Kapoor",  role: "UX Designer",        emoji: "👩‍🎨" },
];

const benefits = [
  "Expert-curated course content updated regularly",
  "Learn at your own pace, anytime and anywhere",
  "Certificates recognized by top companies",
  "Affordable pricing with lifetime access",
];

const About = () => {

  return (
    <div className="about-page">

      {/* ── Hero ── */}
      <section className="ab-hero">
        <span className="ab-blob ab-blob-1" />
        <span className="ab-blob ab-blob-2" />
        <span className="ab-hero-grid" />

        <motion.div className="ab-hero-content"
          initial="hidden" animate="visible" variants={{
            hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } }
          }}
        >
          <motion.span className="ab-hero-badge" variants={fadeUp}>
            🌟 Our Story
          </motion.span>
          <motion.h1 variants={fadeUp}>
            Empowering Learners,
            <span className="ab-grad-text"> Empowering Growth.</span>
          </motion.h1>
          <motion.p variants={fadeUp}>
            We believe in transforming the way people learn. Our platform gives every
            learner the tools, resources, and community to thrive in a constantly evolving world.
          </motion.p>
          <motion.div className="ab-hero-actions" variants={fadeUp}>
            <Link to="/courses" className="ab-btn-primary">Explore Courses</Link>
            <Link to="/register" className="ab-btn-ghost">Join for Free</Link>
          </motion.div>
          <motion.div className="ab-hero-pills" variants={fadeUp}>
            <span>🎓 120K+ Learners</span>
            <span>📚 850+ Courses</span>
            <span>⭐ 4.9 Rating</span>
          </motion.div>
        </motion.div>

        <motion.div className="ab-hero-visual"
          initial={{ opacity: 0, x: 50, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.95, ease: "easeOut", delay: 0.2 }}
        >
          <img src={studentImage} alt="Student Learning" />
          <motion.div className="ab-float-card ab-float-1"
            animate={{ y: [0, -10, 0] }} transition={{ duration: 3.2, repeat: Infinity }}
          >
            <strong>4.9/5</strong><span>learner rating</span>
          </motion.div>
          <motion.div className="ab-float-card ab-float-2"
            animate={{ y: [0, 10, 0] }} transition={{ duration: 3.8, repeat: Infinity }}
          >
            <strong>94%</strong><span>completion rate</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats Band ── */}
      <section className="ab-stats-band">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="ab-stat-card" delay={i}>
            <span className="ab-stat-icon">{s.icon}</span>
            <strong>{s.value}</strong>
            <p>{s.label}</p>
          </Reveal>
        ))}
      </section>

      {/* ── Mission ── */}
      <section className="ab-mission">
        <Reveal className="ab-mission-text" dir="left">
          <span className="ab-tag">Our Mission</span>
          <h2>Making Learning Accessible to Everyone</h2>
          <p>
            Our mission is simple — make learning accessible, engaging, and effective
            for everyone, everywhere. Through cutting-edge technology, high-quality
            content, and a user-friendly experience, we are redefining education for
            the modern era.
          </p>
          <div className="ab-benefit-list">
            {benefits.map((b) => (
              <div key={b} className="ab-benefit-item">
                <span className="ab-benefit-check">✓</span>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="ab-mission-visual" dir="right">
          <img src={onlineClassImage} alt="Online Class" />
          <div className="ab-mission-callout">
            <strong>Next milestone:</strong>
            <p>Complete 2 lessons to unlock your certificate review.</p>
          </div>
        </Reveal>
      </section>

      {/* ── Values ── */}
      <section className="ab-values">
        <Reveal className="ab-section-head">
          <span className="ab-tag">What Drives Us</span>
          <h2>Our Core Values</h2>
          <p>The principles that guide everything we build and do</p>
        </Reveal>
        <div className="ab-values-grid">
          {values.map((v, i) => (
            <Reveal key={v.title} className="ab-value-card" delay={i * 0.1}>
              <div className="ab-value-icon-wrap">
                <span>{v.icon}</span>
              </div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="ab-timeline-section">
        <Reveal className="ab-section-head">
          <span className="ab-tag">Our Journey</span>
          <h2>How We Got Here</h2>
          <p>From a small idea to a global learning community</p>
        </Reveal>
        <div className="ab-timeline">
          <div className="ab-tl-spine" />
          {timeline.map((t, i) => (
            <Reveal
              key={t.year}
              className={`ab-tl-row ${i % 2 === 0 ? "ab-tl-row-left" : "ab-tl-row-right"}`}
              delay={i * 0.1}
            >
              <div className="ab-tl-card">
                <span className="ab-tl-year">{t.year}</span>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
              <div className="ab-tl-dot" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="ab-team">
        <Reveal className="ab-section-head">
          <span className="ab-tag">The People</span>
          <h2>Meet Our Team</h2>
          <p>Passionate individuals building the future of education</p>
        </Reveal>
        <div className="ab-team-grid">
          {team.map((m, i) => (
            <Reveal key={m.name} className="ab-team-card" delay={i * 0.1}>
              <div className="ab-team-avatar">{m.emoji}</div>
              <h4>{m.name}</h4>
              <p>{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;

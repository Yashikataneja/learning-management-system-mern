// src/pages/About.js

import React from 'react';
import './about.css';  // Assuming you'll add some custom CSS here for styling
import studentImage from '../../assets/student.jpg';
import onlineClassImage from '../../assets/online-class.jpg';


const About = () => {
  return (
    <div className="about-container">
      <section className="about-header">
        <h1>Empowering Learners, Empowering Growth</h1>
        <p>
         We believe in transforming the way people learn and grow.
          Our platform is designed to provide learners with the best tools and resources to thrive in a constantly evolving world.
        </p>
        <img src={studentImage} alt="Student Learning" className="about-image"  />
      </section>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is simple: to make learning accessible, engaging, and effective for everyone, everywhere.
          Through cutting-edge technology, high-quality content, and a user-friendly experience, we are redefining education for the modern era.
        </p>
        <img src={onlineClassImage} alt="Online Class" className="about-image" />
      </section>

      <section className="about-section">
        <h2>Our Vision</h2>
        <p>
          To become the leading global platform that empowers individuals and organizations with the knowledge they need to succeed, offering dynamic learning solutions that are both comprehensive and innovative.
        </p>
      </section>

      <section className="about-section">
        <h2>What We Offer</h2>
        <ul>
          <li><strong>Seamless Course Management:</strong> Create, manage, and deliver high-quality online courses with ease.</li>
          <li><strong>Interactive Learning Tools:</strong> From quizzes to assignments, we offer a wide range of interactive features to keep learners engaged.</li>
          <li><strong>Real-time Communication:</strong> Learners and instructors can collaborate via chat, forums, and announcements, fostering a rich learning community.</li>
          <li><strong>Detailed Analytics:</strong> Track learner progress and course engagement with real-time analytics.</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Why Choose Us?</h2>
        <ul>
          <li><strong>User-Centric Design:</strong> We prioritize a simple and intuitive design.</li>
          <li><strong>Scalable Solutions:</strong> Our platform is designed to scale with your needs, whether you're a small startup or a large institution.</li>
          <li><strong>Comprehensive Learning Environment:</strong> From video lectures to downloadable resources, we provide everything you need for an interactive learning experience.</li>
          <li><strong>Secure & Reliable:</strong> We use state-of-the-art security measures to protect your data.</li>
        </ul>
      </section>

      <section className="about-footer">
        <h2>Join Us in Revolutionizing Education</h2>
        <p>
          At [Your LMS Name], we're committed to helping you reach your full potential. Join thousands of learners and instructors who trust us to provide an exceptional learning experience.
        </p>
      </section>
    </div>
  );
};

export default About;

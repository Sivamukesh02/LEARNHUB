import React, { useEffect, useRef, useState } from "react";
import "../assets/Style/style.css";

import image from '../assets/Image/learnhub.jpg';

import img1 from '../assets/Image/c1.jpg';
import img2 from '../assets/Image/c2.jpg';
import img3 from '../assets/Image/c3.jpg';
import img4 from '../assets/Image/c4.jpg';
import img5 from '../assets/Image/c5.jpg';
import img6 from '../assets/Image/c6.jpg';

// ---- Course filter headings (6 tabs) ----
const categories = ["All", "Web Dev", "Designing", "Data Science", "Marketing", "Mobile Apps"];

// ---- Courses data (name, price, etc. inge maathalam) ----
const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Web Dev",
    image: img1,
    instructor: "Arun Kumar",
    level: "Beginner",
    duration: "12 weeks",
    lessons: 48,
    rating: 4.8,
    students: 3200,
    price: 2999,
    oldPrice: 4999,
  },
  {
    id: 2,
    title: "React JS Mastery",
    category: "Web Dev",
    image: img2,
    instructor: "Karthik S",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: 36,
    rating: 4.7,
    students: 2100,
    price: 1999,
    oldPrice: 3499,
  },
  {
    id: 3,
    title: "UI/UX Design with Figma",
    category: "Designing",
    image: img3,
    instructor: "Priya N",
    level: "Beginner",
    duration: "6 weeks",
    lessons: 28,
    rating: 4.9,
    students: 2800,
    price: 1799,
    oldPrice: 2999,
  },
  {
    id: 4,
    title: "Python for Data Science",
    category: "Data Science",
    image: img4,
    instructor: "Meena P",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 42,
    rating: 4.6,
    students: 1900,
    price: 2499,
    oldPrice: 3999,
  },
  {
    id: 5,
    title: "Digital Marketing Pro",
    category: "Marketing",
    image: img5,
    instructor: "Suresh M",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 24,
    rating: 4.5,
    students: 1500,
    price: 1499,
    oldPrice: 2499,
  },
  {
    id: 6,
    title: "Android App Development",
    category: "Mobile Apps",
    image: img6,
    instructor: "Vijay A",
    level: "Advanced",
    duration: "14 weeks",
    lessons: 54,
    rating: 4.7,
    students: 1200,
    price: 3299,
    oldPrice: 5499,
  },
];

// ---- Stats data (numbers odum) ----
const stats = [
  { icon: "🎓", end: 12000, suffix: "+", label: "Active Students" },
  { icon: "📚", end: 100, suffix: "+", label: "Quality Courses" },
  { icon: "🏆", end: 95, suffix: "%", label: "Success Rate" },
  { icon: "👨‍🏫", end: 50, suffix: "+", label: "Expert Instructors" },
];

// ---- "Why Learn With Us?" 4 cards ----
const whyCards = [
  {
    icon: "⏰",
    title: "Flexible Learning",
    text: "Watch lessons whenever you want on your phone, tablet or laptop. No fixed class timings.",
    tag: "Learn at your pace",
  },
  {
    icon: "🎖️",
    title: "Industry Mentors",
    text: "Get guidance from working engineers and designers who share real tips from their jobs.",
    tag: "Learn from experts",
  },
  {
    icon: "💻",
    title: "Hands-on Projects",
    text: "Build real projects in every course and add them to your portfolio.",
    tag: "Build real things",
  },
  {
    icon: "🛡️",
    title: "Verified Certificates",
    text: "Finish a course and get a certificate you can share on LinkedIn and your resume.",
    tag: "Get recognised",
  },
];

// ---- Photo switch section (vera photos venumna inga maathunga) ----
const aboutPhotoOne = img1;
const aboutPhotoTwo = img2;

const aboutPoints = [
  "Short video lessons with practice tasks",
  "Certificates that companies recognise",
  "Free updates for every course you buy",
  "Mentor support and career guidance",
];

// ---- Student reviews (carousel) ----
const reviews = [
  {
    course: "React JS Mastery",
    name: "Ananya Rao",
    role: "Frontend Developer at TechNest",
    rating: 5,
    text: "The step by step projects helped me build my first real React app. I got my first developer job within three months of finishing the course.",
  },
  {
    course: "Python for Data Science",
    name: "Rahul Verma",
    role: "Data Analyst at Insightly",
    rating: 5,
    text: "I came from a commerce background and was afraid of coding. The lessons are so simple that I could follow every topic without any help.",
  },
  {
    course: "UI/UX Design with Figma",
    name: "Kavya Menon",
    role: "UI Designer at PixelCraft",
    rating: 4,
    text: "Mentors gave clear feedback on every design task. My portfolio looks professional now and I get many more interview calls.",
  },
  {
    course: "Android App Development",
    name: "Mohammed Faiz",
    role: "Android Developer at AppWave",
    rating: 5,
    text: "I published my own app on the Play Store before the course even ended. The doubt support team replied very quickly every time.",
  },
];

// ---- Small counter component: 0 la irundhu end number varai odum ----
function Counter({ end, suffix, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // start false na onnum panna venaam
    if (!start) return;

    let current = 0;
    const step = Math.ceil(end / 100);

    const timer = setInterval(() => {
      current = current + step;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(current);
    }, 20);

    // component poga pona timer nirutha
    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function Home() {
  // navbar active link
  const [activeLink, setActiveLink] = useState("Home");

  // login form states
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedUser, setLoggedUser] = useState("");

  // selected course filter
  const [selected, setSelected] = useState("All");

  // stats counter start
  const statsRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  // why cards (stack -> spread)
  const whyRef = useRef(null);
  const [spread, setSpread] = useState(false);

  // photo switch (false = photo one is big)
  const [photoSwap, setPhotoSwap] = useState(false);

  // review carousel
  const [reviewIndex, setReviewIndex] = useState(0);

  // footer email form
  const [email, setEmail] = useState("");
  const [subscribeMsg, setSubscribeMsg] = useState("");

  // stats section screen la theriyum bodhu counter start aagum
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // why cards screen la theriyum bodhu viriyum
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSpread(true);
        }
      },
      { threshold: 0.4 }
    );

    if (whyRef.current) {
      observer.observe(whyRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // open and close login form
  function openLogin() {
    setShowLogin(true);
  }

  function closeLogin() {
    setShowLogin(false);
    setError("");
  }

  // login form submit
  function handleLogin(e) {
    e.preventDefault();

    if (username.trim() === "") {
      setError("Please enter your username");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    setLoggedUser(username);
    setUsername("");
    setPassword("");
    closeLogin();
  }

  // review carousel buttons
  function nextReview() {
    setReviewIndex((reviewIndex + 1) % reviews.length);
  }

  function prevReview() {
    setReviewIndex((reviewIndex - 1 + reviews.length) % reviews.length);
  }

  // footer email form submit
  function handleSubscribe(e) {
    e.preventDefault();

    if (!email.includes("@") || !email.includes(".")) {
      setSubscribeMsg("Please enter a valid email");
      return;
    }

    setSubscribeMsg("Thanks for subscribing!");
    setEmail("");
  }

  // filter courses by selected heading
  const shownCourses = courses.filter((course) => {
    return selected === "All" || course.category === selected;
  });

  const navLinks = ["Home", "Courses", "About", "Instructors", "Contact"];

  // current review and its stars
  const review = reviews[reviewIndex];
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  return (
    <>
      {/* ---------- Navbar ---------- */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-box">🎓</span>
          <span className="logo-text">
            Learn<span className="logo-green">Hub</span>
          </span>
        </div>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={"#" + link.toLowerCase()}
                className={activeLink === link ? "nav-link active" : "nav-link"}
                onClick={() => setActiveLink(link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-buttons">
          {loggedUser === "" ? (
            <button className="btn btn-outline" onClick={openLogin}>
              ➜ Login
            </button>
          ) : (
            <button className="btn btn-outline" onClick={() => setLoggedUser("")}>
              Hi, {loggedUser} · Logout
            </button>
          )}

          <a href="#courses" className="btn btn-green">
            Get Started
          </a>
        </div>
      </nav>

      {/* ---------- Hero ---------- */}
      <section className="hero" id="home">
        <div className="hero-left">
          <span className="hero-badge"> Online Learning Platform</span>

          <h1 className="hero-title">
            Learn New Skills.
            <span className="hero-title-green">Build Your Future.</span>
          </h1>

          <p className="hero-text">
            Learn practical skills from expert instructors and take your career to the next
            level. Master in-demand technologies with real projects.
          </p>

          <div className="hero-buttons">
            <a href="#courses" className="btn btn-green btn-big">
              Explore Courses →
            </a>
            <button className="btn btn-white btn-big" onClick={openLogin}>
              ▷ Start Learning
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-frame">
            <img src={image} alt="Student learning online" className="hero-image" />
          </div>

          {/* floating small cards */}
          <div className="float-card float-one">
            <span className="float-icon purple">👥</span>
            <div>
              <h4>10K+ Students</h4>
              <small>Enrolled Worldwide</small>
            </div>
          </div>

          <div className="float-card float-two">
            <span className="float-icon green">🏅</span>
            <div>
              <h4>Certified Learning</h4>
              <small>Industry Verified</small>
            </div>
          </div>

          <div className="float-card float-three">
            <span className="float-icon blue">📖</span>
            <div>
              <h4>100+ Courses</h4>
              <small>Top Rated Content</small>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- About / Stats ---------- */}
      <section className="about" id="about" ref={statsRef}>
        <div className="about-left">
          <h2 className="section-title">Why students choose LearnHub</h2>
          <p className="about-text">
            We keep learning simple. Short lessons, real projects and friendly teachers help
            you go from beginner to job ready.
          </p>

          <ul className="points">
            <li>
              <span className="tick">✓</span>
              Learn with real-time projects
            </li>
            <li>
              <span className="tick">✓</span>
              Get certified by industry experts
            </li>
            <li>
              <span className="tick">✓</span>
              Study anytime on phone or laptop
            </li>
          </ul>
        </div>

        <div className="about-right">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <span className="stat-icon">{item.icon}</span>
              <h3 className="stat-number">
                <Counter end={item.end} suffix={item.suffix} start={startCount} />
              </h3>
              <p className="stat-label">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Courses ---------- */}
      <section className="courses" id="courses">
        <h2 className="section-title center">Our Popular Courses</h2>
        <p className="section-sub">Pick a topic and start learning today.</p>

        {/* filter headings */}
        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={selected === cat ? "filter-btn active" : "filter-btn"}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* course cards - 3 in one line */}
        <div className="course-grid">
          {shownCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-img-box">
                <img src={course.image} alt={course.title} className="course-img" />
                <span className="course-tag">{course.category}</span>
              </div>

              <div className="course-body">
                <p className="course-level">{course.level}</p>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-teacher">By {course.instructor}</p>

                <div className="course-meta">
                  <span>⏱ {course.duration}</span>
                  <span>📚 {course.lessons} lessons</span>
                </div>

                <p className="course-rating">
                  ⭐ {course.rating}
                  <span className="course-students"> ({course.students.toLocaleString()} students)</span>
                </p>

                <div className="course-bottom">
                  <div>
                    <span className="course-price">₹{course.price.toLocaleString()}</span>
                    <span className="course-old-price">₹{course.oldPrice.toLocaleString()}</span>
                  </div>
                  <button className="btn btn-green btn-small">Enroll Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Why Learn With Us? (cards stick together, then spread) ---------- */}
      <section className="why">
        <h2 className="section-title center">Why Learn With Us?</h2>
        <p className="section-sub">
          Everything you need to learn new skills and reach your career goals, in one place.
        </p>

        <div className={spread ? "why-cards" : "why-cards stacked"} ref={whyRef}>
          {whyCards.map((card, index) => (
            <div className={"why-card card-" + index} key={card.title}>
              <div className="why-top">
                <span className="why-icon">{card.icon}</span>
                <h3 className="why-title">{card.title}</h3>
                <p className="why-text">{card.text}</p>
              </div>
              <div className="why-tag">{card.tag}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Learning Made Simple (click small photo to switch) ---------- */}
      <section className="simple-section">
        <div className="simple-photos">
          <div className="photo-badge">
            <strong>10+</strong>
            <span>Years of Teaching Excellence</span>
          </div>

          {/* big photo */}
          <img
            key={photoSwap ? "big-two" : "big-one"}
            src={photoSwap ? aboutPhotoTwo : aboutPhotoOne}
            alt="Learning at LearnHub"
            className="photo-big"
          />

          {/* small photo - click panna big photo ah maarum */}
          <div className="photo-small-box" onClick={() => setPhotoSwap(!photoSwap)}>
            <img
              key={photoSwap ? "small-one" : "small-two"}
              src={photoSwap ? aboutPhotoOne : aboutPhotoTwo}
              alt="Students learning together"
              className="photo-small"
            />
            <span className="switch-icon">⇄</span>
          </div>
        </div>

        <div className="simple-content">
          <span className="simple-badge">About Our Platform</span>
          <h2 className="simple-title">Learning Made Simple</h2>
          <p className="simple-text">
            LearnHub brings affordable and practical courses to students and working
            professionals. Whether you want to start a new career or grow in your current
            job, every lesson is planned to help you learn faster and apply it in real work.
          </p>

          <ul className="points">
            {aboutPoints.map((point) => (
              <li key={point}>
                <span className="tick">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- What Our Students Say (carousel) ---------- */}
      <section className="reviews">
        <h2 className="section-title center">What Our Students Say</h2>
        <p className="section-sub">
          Real stories from learners who started with us and reached their goals.
        </p>

        <div className="review-box" key={reviewIndex}>
          <span className="review-course">🎓 {review.course}</span>
          <p className="review-quote-mark">“</p>
          <p className="review-stars">{stars}</p>
          <p className="review-text">"{review.text}"</p>

          <div className="review-person">
            <span className="review-avatar">{review.name.charAt(0)}</span>
            <div>
              <h4 className="review-name">{review.name}</h4>
              <small className="review-role">{review.role}</small>
            </div>
          </div>
        </div>

        {/* arrow buttons + dots */}
        <div className="review-controls">
          <button className="arrow-btn" onClick={prevReview}>
            ←
          </button>

          <div className="dots">
            {reviews.map((item, index) => (
              <span
                key={item.name}
                className={reviewIndex === index ? "dot active" : "dot"}
                onClick={() => setReviewIndex(index)}
              ></span>
            ))}
          </div>

          <button className="arrow-btn" onClick={nextReview}>
            →
          </button>
        </div>
      </section>

      {/* ---------- Start Learning Today (call to action) ---------- */}
      <section className="cta">
        <h2 className="cta-title">Start Learning Today</h2>
        <p className="cta-text">
          Join thousands of students who are building new skills with LearnHub.
          Create your free account and start your first lesson in minutes.
        </p>
        <button className="btn btn-yellow btn-big" onClick={openLogin}>
          Get Started
        </button>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer" id="contact">
        <div className="footer-top">
          {/* brand + social icons */}
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-box">🎓</span>
              <span className="logo-text">
                Learn<span className="logo-green">Hub</span>
              </span>
            </div>
            <p className="footer-about">
              Practical online courses to help you learn new skills and grow your career.
            </p>

            <div className="social-icons">
              {/* LinkedIn */}
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="social-btn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* Twitter */}
              <a href="https://www.twitter.com" target="_blank" rel="noreferrer" className="social-btn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>

              {/* GitHub */}
              <a href="https://www.github.com" target="_blank" rel="noreferrer" className="social-btn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
          </div>

          {/* quick links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          {/* email form */}
          <div className="footer-form">
            <h4>Stay Updated</h4>
            <p>Get new course updates and learning tips in your inbox.</p>

            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="text"
                className="subscribe-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-green">
                Subscribe
              </button>
            </form>

            {subscribeMsg !== "" && (
              <p className={subscribeMsg.startsWith("Thanks") ? "subscribe-msg ok" : "subscribe-msg bad"}>
                {subscribeMsg}
              </p>
            )}
          </div>
        </div>

        <p className="footer-bottom">© 2026 LearnHub. All rights reserved.</p>
      </footer>

      {/* ---------- Login form (popup) ---------- */}
      {showLogin && (
        <div className="modal-bg" onClick={closeLogin}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeLogin}>
              ✕
            </button>

            <h2 className="modal-title">Welcome back </h2>
            <p className="modal-sub">Login to continue learning</p>

            <form onSubmit={handleLogin}>
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error !== "" && <p className="form-error">{error}</p>}

              <button type="submit" className="btn btn-green full-btn">
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
export default Home;
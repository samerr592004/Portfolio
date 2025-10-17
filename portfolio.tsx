"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import emailjs from 'emailjs-com';
import { useRef as useReactRef, FormEvent } from 'react';
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  Moon,
  Sun,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Code,
  Database,
  Globe,
  PenToolIcon as Tool,
  User,
  MessageSquare,
  Send,
  Building,
  GraduationCap,
  FileText,
  Menu,
  X,
} from "lucide-react"

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Refs for animations
  const homeRef = useRef(null)
  const aboutRef = useRef(null)
  const skillsRef = useRef(null)
  const projectsRef = useRef(null)
  const experienceRef = useRef(null)
  const educationRef = useRef(null)
  const resumeRef = useRef(null)
  const contactRef = useRef(null)

  // Section titles refs
  const sectionTitlesRef = useRef<HTMLHeadingElement[]>([])
  const skillCardsRef = useRef<HTMLDivElement[]>([])
  const projectCardsRef = useRef<HTMLDivElement[]>([])
  const experienceCardsRef = useRef<HTMLDivElement[]>([])
  const educationCardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // GSAP Animations with ScrollTrigger
  useEffect(() => {
    // Home section animation
    const tl = gsap.timeline()
    tl.from(".home-content", {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: "power3.out"
    })
    .from(".home-image", {
      duration: 1,
      scale: 0.8,
      opacity: 0,
      ease: "back.out(1.7)"
    }, "-=0.5")

    // Section title animations
    sectionTitlesRef.current.forEach((title, index) => {
      if (title) {
        gsap.fromTo(title, 
          {
            y: 50,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: title,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Skill cards animation
    skillCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          {
            y: 60,
            opacity: 0,
            scale: 0.9
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.2)",
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Project cards animation
    projectCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          {
            y: 80,
            opacity: 0,
            rotationY: 10
          },
          {
            y: 0,
            opacity: 1,
            rotationY: 0,
            duration: 1,
            ease: "power3.out",
            delay: index * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Experience cards animation
    experienceCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          {
            x: index % 2 === 0 ? -50 : 50,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: index * 0.2,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Education cards animation
    educationCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          {
            y: 60,
            opacity: 0,
            scale: 0.95
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.3)",
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Resume section animation
    gsap.fromTo(".resume-content", 
      {
        scale: 0.8,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".resume-content",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Contact form animation
    gsap.fromTo(".contact-form", 
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Contact info animation
    gsap.fromTo(".contact-info", 
      {
        x: -50,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-info",
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Skill badges stagger animation
    gsap.fromTo('.skill-badge', 
      {
        scale: 0,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Nav items animation
    gsap.fromTo(".nav-item", 
      {
        y: -20,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.5
      }
    )

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Add ref to section titles
  const addToTitleRefs = (el: HTMLHeadingElement | null) => {
    if (el && !sectionTitlesRef.current.includes(el)) {
      sectionTitlesRef.current.push(el)
    }
  }

  // Add ref to skill cards
  const addToSkillCardsRefs = (el: HTMLDivElement | null) => {
    if (el && !skillCardsRef.current.includes(el)) {
      skillCardsRef.current.push(el)
    }
  }

  // Add ref to project cards
  const addToProjectCardsRefs = (el: HTMLDivElement | null) => {
    if (el && !projectCardsRef.current.includes(el)) {
      projectCardsRef.current.push(el)
    }
  }

  // Add ref to experience cards
  const addToExperienceCardsRefs = (el: HTMLDivElement | null) => {
    if (el && !experienceCardsRef.current.includes(el)) {
      experienceCardsRef.current.push(el)
    }
  }

  // Add ref to education cards
  const addToEducationCardsRefs = (el: HTMLDivElement | null) => {
    if (el && !educationCardsRef.current.includes(el)) {
      educationCardsRef.current.push(el)
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setMobileMenuOpen(false)
    }
  }

  const skills = {
    languages: ["JavaScript (ES6+)", "Node.js", "MongoDB (Query Language)", "SQL", "Java"],
    frameworksAndLibraries: ["React.js", "Express.js", "Mongoose", "Spring Boot (basic)"],
    webDev: ["HTML", "CSS", "Tailwind CSS", "Sass", "REST APIs", "JWT Authentication", "GSAP", "Framer Motion"],
    tools: ["Git", "GitHub", "Postman", "MySQL", "Docker (basic)", "Maven", "IntelliJ IDEA", "VS Code", "MongoDB Compass"],
    concepts: ["OOPs", "Data Structures", "State Management (Redux/Context API)", "Authentication", "Responsive Design", "API Integration"],
    salesforce: ["Basic Salesforce CRM", "Trailhead learning modules", "App Builder", "Custom Objects", "Salesforce Playground"]
  }

  const form = useReactRef<HTMLFormElement>(null);

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
      if (!form.current) return;
  emailjs.sendForm(
    'service_c7qvjl9',   // Replace with actual SERVICE ID
    'template_x01thqe',  // Replace with actual TEMPLATE ID
    form.current,
    'p5BJB_Yom4DtZc5cE'    // Replace with actual PUBLIC KEY
  ).then(
    (result) => {
      alert("Message sent!");
    },
    (error) => {
      alert("Failed to send message.");
    }
  );

  e.currentTarget.reset(); // Clear the form
};

  const projects = [
    {
      title: "Hospital Management System",
      description:
        "Built a full-stack hospital management system where patients can register, book appointments, and reserve hospital beds. Enabled admins to add/manage doctors and hospital resources, while doctors can efficiently manage their appointments. Implemented secure JWT-based authentication, CRUD operations, and image storage using Cloudinary.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT", "Cloudinary"],
      icon: <Building className="w-6 h-6" />,
      link: "https://github.com/samerr592004/Hospital-Resource-Management-and-Patient-Flow-Optimization-SIH1620-" // Update with your actual GitHub link
    },
    {
      title: "Real Time Chat Application",
      description:
        "Built a real-time chat application with one-to-one/group messaging, online status, typing indicators, and message history. Implemented JWT-based authentication and real-time communication using WebSocket (Socket.io).",
      tech: ["MongoDB", "Express.js", "Node.js", "React.js", "Zustand", "Tailwind CSS", "Socket.io", "JWT"],
      icon: <MessageSquare className="w-6 h-6" />,
      link: "https://github.com/samerr592004/ChatApplication_MERN" // Update with your actual GitHub link
    },
    {
      title: "CMS - Catering Management System",
      description:
        "Built a real-time project for a client - a Catering Management System with 3 user roles (Client, Manager, Super Admin), improving event coordination efficiency by 40%. Features include event booking, inventory, and resource allocation, reducing manual effort by 60%.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS"],
      icon: <User className="w-6 h-6" />,
      link: "https://github.com/Prateeksen27/Catering-Management-System" // Update with your actual GitHub link
    },
  ]

  const education = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      school: "GET University, Gunupur",
      period: "Aug 2022 - Jun 2026",
      details: "CGPA: 8.56"
    },
    {
      degree: "Class 12th",
      school: "AGRC, Berhampur (CHSE, Odisha)",
      period: "Jul 2020 - Jun 2022",
      details: "Percentage: 81%"
    },
    {
      degree: "Class 10th",
      school: "Khairaputi Panchayat High School, Khairaputi (BSE, Odisha)",
      period: "Jul 2019 - Jun 2020",
      details: "Percentage: 68%"
    }
  ]

  const experiences = [
    {
      role: "Web Developer Intern",
      company: "Hindustan Aeronautics Limited (HAL)",
      description: "Developed and maintained web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js), focusing on performance optimization and user experience. Gained practical experience in API development, database integration, debugging, and version control with Git."
    },
    {
      role: "Java Intern",
      company: "Gandhi Institute Of Technology And Engineering",
      description: "Completed a 30-day offline internship focused on core Java development, enhancing skills in OOPs, exception handling, collections, JDBC, and project structuring. Gained practical experience with Spring Boot, JPA, Hibernate, and Postman while building and debugging Java applications."
    }
  ]

  const certifications = [
    "The Complete Full-Stack Web Development Bootcamp - Udemy | Instructor: Dr. Angela Yu",
    "Spring Boot Course: Certified Course for Essential Skills - Scaler Topics",
    "Programming using Java - JavaScriptBoard Certificate (Issued: June 24, 2025)"
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark" : ""}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Sameer Kumar Nayak
                <p className="text-sm md:text-lg font-semibold text-gray-700 dark:text-gray-300">Software Developer</p>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-6 lg:space-x-8">
                {["home", "about", "skills", "projects", "experience", "education", "resume", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400 nav-item ${
                      activeSection === section ? "text-blue-600 dark:text-blue-400" : ""
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-col space-y-4">
                  {["home", "about", "skills", "projects", "experience", "education", "resume", "contact"].map((section) => (
                    <button
                      key={section}
                      onClick={() => scrollToSection(section)}
                      className={`capitalize text-left py-2 px-4 rounded-lg transition-colors duration-200 ${
                        activeSection === section 
                          ? "bg-blue-600 text-white" 
                          : "hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      {section}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Home Section */}
        <section id="home" ref={homeRef} className="pt-20 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6 home-content order-2 lg:order-1">
                <div className="space-y-4 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Sameer Kumar Nayak
                    </span>
                  </h1>
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 font-semibold">
                    Software Developer
                  </p>
                  <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
                    A passionate Computer Science student building innovative and efficient applications
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3"
                    onClick={() => {
                      const link = document.createElement("a")
                      link.href = "/Sameer_Kumar_Nayak_Resume.pdf"
                      link.download = "Sameer_Kumar_Nayak_Resume.pdf"
                      link.click()
                    }}
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => scrollToSection("contact")}
                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-white"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Me
                  </Button>
                </div>

                <div className="flex justify-center lg:justify-start space-x-4 pt-4">
                  <a href="https://github.com/samerr592004" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
                    <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a href="https://www.linkedin.com/in/sameer-kumar-nayak-66475328a/" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a href="mailto:sameerkumarnayak98@gmail.com" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                </div>
              </div>

              {/* Image */}
              <div className="w-full lg:w-1/2 flex justify-center home-image order-1 lg:order-2 mb-8 lg:mb-0">
                <div className="relative">
                  <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-2">
                    <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                      <img
                        src="/ProfileImage.jpg"
                        alt="Sameer Kumar Nayak"
                        className="w-full h-full object-cover rounded-full"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                              <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 rounded-full">
                                <span class="text-white text-2xl font-bold">SKN</span>
                              </div>
                            `;
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-green-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" ref={aboutRef} className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <Card className="shadow-lg about-card">
              <CardContent className="p-6 sm:p-8">
                <p className="text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                  🚀 Final-year B.Tech Computer Science student passionate about full-stack development, with expertise in 
                  the MERN stack, Java, and Spring Boot. I strive to create innovative, efficient, and user-friendly applications 
                  while writing clean and maintainable code.
                  <br /><br />
                  Through academic projects and internships, I've gained hands-on experience in building scalable web applications, 
                  implementing secure authentication systems, and working with modern development tools. I enjoy collaborating with 
                  teams and contributing to impactful software solutions.
                  <br /><br />
                  Currently seeking software development roles where I can apply my skills in MERN stack, Java, and Spring Boot 
                  to create meaningful applications and grow professionally in a collaborative environment.
                </p>
                <br />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                  <div>
                    <strong>📍 Location:</strong> India (GMT+5:30)
                  </div>
                  <div>
                    <strong>📧 Email:</strong> sameerkumarnayak98@gmail.com
                  </div>
                  <div>
                    <strong>📱 Phone:</strong> +91 8093660686
                  </div>
                  <div>
                    <strong>🎯 Status:</strong> Open to opportunities
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" ref={skillsRef} className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Skills
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {Object.entries(skills).map(([category, skillList], index) => (
                <Card 
                  key={category} 
                  ref={addToSkillCardsRefs}
                  className="shadow-lg hover:shadow-xl transition-shadow duration-300 skill-card"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg sm:text-xl">
                      {category === 'languages' && <Code className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-600" />}
                      {category === 'frameworksAndLibraries' && <Database className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-purple-600" />}
                      {category === 'webDev' && <Globe className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-green-600" />}
                      {category === 'tools' && <Tool className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-orange-600" />}
                      {category === 'concepts' && <User className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-red-600" />}
                      {category === 'salesforce' && <Building className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-indigo-600" />}
                      {category.split(/(?=[A-Z])/).join(' ')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <Badge key={skill} variant="secondary" className="skill-badge">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" ref={projectsRef} className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Projects
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  ref={addToProjectCardsRefs}
                  className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 project-card"
                >
                  <CardHeader>
                    <div className="flex items-center mb-2">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg mr-3">{project.icon}</div>
                      <CardTitle className="text-lg sm:text-xl">{project.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm sm:text-base mb-4">{project.description}</CardDescription>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" ref={experienceRef} className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Experience
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {experiences.map((exp, index) => (
                <Card 
                  key={index} 
                  ref={addToExperienceCardsRefs}
                  className="shadow-lg hover:shadow-xl transition-shadow duration-300 experience-card"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold">{exp.role}</h3>
                        <p className="text-base sm:text-lg text-blue-600 dark:text-blue-400">{exp.company}</p>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" ref={educationRef} className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Education
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {education.map((edu, index) => (
                <Card 
                  key={index} 
                  ref={addToEducationCardsRefs}
                  className="shadow-lg hover:shadow-xl transition-shadow duration-300 education-card"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-blue-600" />
                          <h3 className="text-lg sm:text-xl font-semibold">{edu.degree}</h3>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-1">{edu.school}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{edu.period}</p>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-medium">{edu.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-12 sm:mt-16">
              <h3 className="text-2xl font-bold mb-6 sm:mb-8 text-center">Certifications</h3>
              <Card className="shadow-lg">
                <CardContent className="p-4 sm:p-6">
                  <ul className="space-y-2 sm:space-y-3">
                    {certifications.map((cert, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" ref={resumeRef} className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Resume
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mt-4">
                Download my resume to learn more about my experience and skills
              </p>
            </div>

            {/* Resume Preview */}
            <Card className="shadow-lg mb-8 resume-content">
              <CardContent className="p-4">
                <div className="bg-white dark:bg-gray-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
                  <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Resume Preview</h3>
                  <p className="text-gray-500 mb-6">Click below to view or download my full resume</p>
                  
                  <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <img src="/Sameer_Kumar_Nayak_Resume_page.jpg" alt="Resume" />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => window.open('/Sameer_Kumar_Nayak_Resume.pdf', '_blank')}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View PDF
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const link = document.createElement("a")
                        link.href = "/Sameer_Kumar_Nayak_Resume.pdf"
                        link.download = "Sameer_Kumar_Nayak_Resume.pdf"
                        link.click()
                      }}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" ref={contactRef} className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 
                ref={addToTitleRefs}
                className="text-3xl sm:text-4xl font-bold mb-4"
              >
                Contact Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div className="contact-info">
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Get In Touch</h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-6 sm:mb-8">
                  I'm always open to discussing new opportunities, interesting projects, or just having a chat about
                  technology.
                </p>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 text-blue-600" />
                    <a href="mailto:sameerkumarnayak98@gmail.com" className="hover:text-blue-600 transition-colors text-sm sm:text-base">
                      sameerkumarnayak98@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Github className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 text-gray-800 dark:text-gray-200" />
                    <a href="https://github.com/samerr592004" className="hover:text-blue-600 transition-colors text-sm sm:text-base">
                      github.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 text-blue-600" />
                    <a href="https://www.linkedin.com/in/sameer-kumar-nayak-66475328a/" className="hover:text-blue-600 transition-colors text-sm sm:text-base">
                      linkedin.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 text-green-600 font-bold">📱</span>
                    <span className="text-sm sm:text-base">+91 8093660686</span>
                  </div>
                </div>
              </div>

              <Card className="shadow-lg contact-form">
                <CardContent className="p-4 sm:p-6">
                  <form ref={form} onSubmit={sendEmail} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                      <Input id="name" name="user_name" placeholder="Your Name" required/>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                      <Input id="email" name="user_email" type="email" placeholder="your.email@example.com" required/>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                      <Textarea id="message" name="message" placeholder="Your message..." rows={5} required/>
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 sm:py-8 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-gray-600 dark:text-gray-300">
              <p className="text-sm sm:text-base">&copy; 2024 Sameer Kumar Nayak. All rights reserved.</p>
              <p className="mt-2 text-xs sm:text-sm">Developed by Sameer Kumar Nayak</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
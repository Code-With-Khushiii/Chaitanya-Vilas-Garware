import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Rocket,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  dates: string;
  highlights: string[];
};

type ProjectItem = {
  title: string;
  subtitle: string;
  category: string;
  introduction: string;
  problem: string;
  objective: string;
  methodology: string[];
  results: string[];
  conclusion: string;
  link?: string;
};

type SkillCategory = {
  icon: typeof Target;
  title: string;
  skills: string[];
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;

        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary =
    'Cybersecurity Analyst with experience in SOC operations, threat detection, incident response, vulnerability management, and SIEM monitoring across healthcare, cloud, and enterprise environments. Reduced mean time to detect threats by 45%, increased IDS detection capability by 70%, cut false positives by 20%, and helped remediate 30+ critical vulnerabilities through SIEM engineering, log analysis, and security assessments.';

  const experience: ExperienceItem[] = [
    {
      company: 'University of Alabama at Birmingham',
      role: 'Graduate Teaching Assistant, Computer Networks (CS 334/534)',
      location: 'Birmingham, Alabama, USA',
      dates: 'Jan 2026 - Present',
      highlights: [
        'Delivered weekly computer networks lab sessions for 80+ students, strengthening hands-on understanding of networking fundamentals, Linux systems, and troubleshooting workflows in structured classroom environments.',
        'Mentored 80+ students in Python scripting and secure Linux configuration, improving lab performance by 27% and reinforcing practical troubleshooting across networking and system administration tasks.',
      ],
    },
    {
      company: 'Medlaunch Concepts',
      role: 'Cybersecurity Specialist',
      location: 'Birmingham, Alabama, USA',
      dates: 'Sep 2025 - Dec 2025',
      highlights: [
        'Engineered real-time SIEM dashboards and automated alerting pipelines in Splunk and QRadar, reducing threat detection time by 45% across monitored healthcare systems.',
        'Led end-to-end security assessments across healthcare environments using ISO 27001 and HITRUST frameworks, identifying and remediating 30+ critical vulnerabilities to strengthen security posture and risk management.',
        'Drove vulnerability remediation efforts by prioritizing critical findings, validating fixes, and aligning controls with internal security standards, enabling 100% compliance with defined security requirements.',
      ],
    },
    {
      company: 'Palo Alto Networks - AICTE',
      role: 'Cybersecurity Intern',
      location: 'India',
      dates: 'May 2023 - Jul 2023',
      highlights: [
        'Deployed and tuned Snort and Suricata IDS detection rules across live network environments, increasing threat detection coverage by 70% and reducing false-positive alerts by 20%.',
        'Executed 5+ vulnerability assessments and penetration tests using Kali Linux and Nmap on live network segments, identifying and validating remediation for 15+ critical security vulnerabilities.',
        'Analyzed network traffic and attack patterns to strengthen IDS tuning, improve alert fidelity, and support faster detection of suspicious activity across monitored systems.',
      ],
    },
    {
      company: 'AWS Academy - AICTE',
      role: 'Data Analytics Intern',
      location: 'India',
      dates: 'Dec 2022 - Feb 2023',
      highlights: [
        'Analyzed 47+ GB of security log data using AWS Athena and Amazon Redshift, strengthening security monitoring and delivering real-time visibility into compliance controls through QuickSight dashboards.',
        'Automated security data processing and reporting workflows using Python and Bash, reducing runtime by 40% and enabling scalable, repeatable log analysis and reporting across cloud environments.',
      ],
    },
  ];

  const projects: ProjectItem[] = [
    {
      title: 'OpenSOC-AI',
      subtitle: 'AI-powered SOC automation tool with Splunk integration',
      category: 'SOC Automation',
      introduction:
        'Engineered an AI-powered SOC automation tool using TinyLlama-1.1B and QLoRA, integrated with Splunk SIEM to deliver structured threat intelligence for security logs.',
      problem:
        'Security operations teams face large alert volumes and repetitive manual triage, making it difficult to enrich logs quickly and consistently.',
      objective:
        'Build an analyst-support tool that improves SOC efficiency by generating fast, structured threat intelligence outputs directly from incoming logs.',
      methodology: [
        'Built the workflow around TinyLlama-1.1B with QLoRA for efficient fine-tuning.',
        'Integrated the model pipeline with Splunk SIEM for near real-time enrichment.',
        'Structured detections around 10 MITRE ATT&CK categories for consistent triage output.',
        'Measured runtime, classification quality, and training efficiency against SOC-oriented goals.',
      ],
      results: [
        'Delivered structured threat intelligence in under 2 seconds per log.',
        'Reduced training cost by 98.9% through parameter-efficient fine-tuning.',
        'Achieved 68% accuracy with a 0.68 F1-score across 10 MITRE ATT&CK categories.',
      ],
      conclusion:
        'The project demonstrates a practical approach to AI-assisted SOC workflows by combining efficient language models with SIEM-driven threat analysis.',
    },
    {
      title: 'Quantum-Safe Password Manager',
      subtitle: 'Post-quantum credential security project',
      category: 'Applied Cryptography',
      introduction:
        'Implemented a post-quantum password manager using Kyber encryption to strengthen credential protection against future cryptographic threats.',
      problem:
        'Traditional encryption approaches may become vulnerable in a post-quantum era, creating long-term risk for credential storage and access systems.',
      objective:
        'Design a password manager that applies post-quantum encryption while aligning security controls with recognized cybersecurity frameworks.',
      methodology: [
        'Implemented Kyber-based encryption for secure credential protection.',
        'Validated the design through structured risk assessment and control review.',
        'Mapped protection measures to NIST and ISO 27001 aligned expectations.',
        'Tested end-to-end protection coverage against project security goals.',
      ],
      results: [
        'Implemented post-quantum protection for stored credentials.',
        'Validated 95% security coverage through risk assessment.',
        'Aligned the solution with NIST and ISO 27001 security principles.',
      ],
      conclusion:
        'This project highlights a forward-looking approach to password security by combining post-quantum cryptography with standards-aligned control design.',
    },
  ];

  const skillCategories: SkillCategory[] = [
    {
      icon: Target,
      title: 'Core Cybersecurity',
      skills: [
        'Cybersecurity',
        'Information Security',
        'Security Operations',
        'Threat Detection',
        'Threat Hunting',
        'Vulnerability Management',
        'Security Monitoring',
        'Incident Response',
        'Log Analysis',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Defense, SOC & Detection',
      skills: [
        'SOC Operations',
        'SIEM',
        'Splunk',
        'QRadar',
        'ELK',
        'IDS',
        'IPS',
        'EDR',
        'XDR',
        'CrowdStrike',
        'SentinelOne',
        'Alert Triage',
        'Detection Rules',
        'Incident Handling',
        'Systems Administration',
      ],
    },
    {
      icon: Users,
      title: 'Assessment & Offensive',
      skills: [
        'Vulnerability Assessments',
        'Penetration Testing',
        'Kali Linux',
        'Nmap',
        'Snort',
        'Suricata',
        'Risk Assessment',
        'Network Security',
        'Troubleshooting',
      ],
    },
    {
      icon: Lightbulb,
      title: 'Cloud & Automation',
      skills: [
        'AWS',
        'AWS Athena',
        'Amazon Redshift',
        'Amazon QuickSight',
        'Python',
        'Bash',
        'PowerShell',
        'Linux',
        'Process Automation',
        'Continuous Monitoring',
        'Security Reporting',
      ],
    },
  ];

  const education = [
    {
      school: 'University of Alabama at Birmingham',
      degree: 'Master of Science in Cybersecurity',
      location: 'Birmingham, Alabama, USA',
      dates: 'Aug 2024 - Present',
      details: 'Graduate study in cybersecurity with focus areas spanning security operations, systems, networking, and defensive analysis.',
    },
    {
      school: 'AISSMS Institute of Information Technology',
      degree: 'Bachelor of Engineering in Computer Engineering',
      location: 'Pune, India',
      dates: 'Aug 2020 - May 2024',
      details: 'Undergraduate training in computer engineering, networking, systems, and software-driven problem solving.',
    },
  ];

  const certifications = [
    {
      title: 'CompTIA Security+',
      platform: 'CompTIA',
      description: 'Certified foundation in cybersecurity operations, threats, risk management, network security, and incident response.',
    },
    {
      title: 'Certified SOC Analyst',
      platform: 'SOC Analyst Certification',
      description: 'Focused on SOC workflows, alert triage, log analysis, security monitoring, and incident handling.',
    },
    {
      title: 'ISO/IEC 27001 Information Security Associate',
      platform: 'ISO/IEC 27001',
      description: 'Demonstrates knowledge of information security management systems and ISO 27001 aligned security practices.',
    },
  ];

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'summary', label: 'Summary' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-auto">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              CHAITANYA GARWARE
            </div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${
                    activeSection === item.id ? 'text-black font-medium' : 'text-brown hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button className="md:hidden text-black" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Chaitanya Vilas Garware"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              CHAITANYA VILAS GARWARE
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Cybersecurity Analyst | SOC Analyst | Threat Detection | Incident Response | SIEM, Splunk
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              BIRMINGHAM, ALABAMA, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'MTTD REDUCTION', value: '45%', detail: 'Faster threat detection' },
              { label: 'IDS CAPABILITY GAIN', value: '70%', detail: 'Improved detection coverage' },
              { label: 'CRITICAL FIXES DRIVEN', value: '30+', detail: 'Vulnerabilities remediated' },
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Cybersecurity professional focused on SOC operations, SIEM engineering, threat detection, vulnerability management, and security monitoring across healthcare, cloud, and enterprise systems.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Threat Detection',
                detail:
                  'Hands-on with Splunk, QRadar, Snort, and Suricata to tune dashboards, alerts, and IDS detections that improve signal quality and reduce analyst response time.',
              },
              {
                icon: Rocket,
                title: 'Incident Response',
                detail:
                  'Supports triage, investigation, remediation validation, and operational monitoring with a focus on fast detection, practical response, and measurable security outcomes.',
              },
              {
                icon: Lightbulb,
                title: 'Automation & Cloud',
                detail:
                  'Uses Python, Bash, PowerShell, Linux, and AWS services to automate reporting, analyze log pipelines, and strengthen repeatable security operations.',
              },
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Experience spanning SOC operations, SIEM monitoring, threat analysis, vulnerability assessment, and technical mentoring.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} | {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">�</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Security-focused projects in SOC automation and future-ready cryptography.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">{project.subtitle}</p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">{project.introduction}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in the implementation details behind these projects?
              <button onClick={() => scrollToSection('contact')} className="text-black ml-1 italic">
                Reach out.
              </button>
            </p>
          </div>
        </div>
      </section>

      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">{projects[selectedProject].subtitle}</p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">{projects[selectedProject].introduction}</p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">{projects[selectedProject].problem}</p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">{projects[selectedProject].objective}</p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">�</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">�</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">{projects[selectedProject].conclusion}</p>
              </div>

              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">LINK</h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Core security, SOC tooling, vulnerability assessment, and cloud automation capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} | {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                <p className="text-brown leading-relaxed font-light">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Open to cybersecurity analyst, SOC analyst, threat detection, incident response, and SIEM engineering opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-2xl mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a href="tel:+12057476214" className="text-white/80 font-light hover:text-white transition-colors">
                +1 (205) 747-6214
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/chaitanya-garware/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                linkedin.com/in/chaitanya-garware
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:chaitanya.garware27@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                chaitanya.garware27@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">� 2026 Chaitanya Vilas Garware | Cybersecurity Portfolio</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

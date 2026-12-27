import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowDown,
  Activity,
  Leaf,
  LockKeyhole,
  ArrowUp,
  ArrowUpRight,
  FileText,
  Github,
  MapPin,
  Mail,
  Terminal,
  CodeXml,
  Database,
  Braces,
  Wrench,
  Network,
  Video,
  GraduationCap,
  Trophy,
  Package,
  Copy,
  Check,
} from "lucide-react";
import portrait from "@/assets/moses-portrait.jpg";
export const Route = createFileRoute("/")({ component: Index });
const github = "https://github.com/Moses0305";
const email = "saliviomosesandrew8@gmail.com";

const projects = [
  {
    title: "CP360 Asset Inventory System",
    repo: "CP-360-Asset-Inventory",
    category: "ContactPoint 360 · Internship",
    icon: Package,
    description:
      "I added electronic signatures to the equipment request timeline. Teams can now see who signed for an item and generate a PDF receipt without asking for a second signature.",
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    title: "TraceTide",
    repo: "TraceTide",
    category: "IoT · Sensor diagnostics",
    icon: Activity,
    description:
      "I built a browser dashboard and Node.js CLI to flag gaps, spikes and flatlines in sensor logs. Replay a synthetic water-level trace or inspect your own CSV locally.",
    stack: ["JavaScript", "Node.js", "SVG", "GitHub Actions"],
    demo: "https://moses0305.github.io/TraceTide/",
  },
  {
    title: "RhizoGuard",
    repo: "RhizoGuard",
    category: "Thesis · Mangrove monitoring",
    icon: Leaf,
    description:
      "My thesis project pairs water sensor readings with camera images of mangrove restoration sites. Reviewers can check the pH, salinity and tide level at the time of a flagged image.",
    stack: ["React", "TypeScript", "Python", "ESP32", "Raspberry Pi"],
  },
  {
    title: "NumLock",
    repo: "NumLock",
    category: "Embedded systems · Simulator",
    icon: LockKeyhole,
    description:
      "This interactive door lock simulator lets you try a keypad, watch the lock respond and review access logs. It can also generate an Arduino sketch for an ESP32 board.",
    stack: ["React", "TypeScript", "Web Serial", "ESP32", "Arduino"],
  },
  {
    title: "Local Athlete Spotlight",
    repo: "local-athlete-spotlight",
    category: "Community sports · Fork",
    icon: Trophy,
    description:
      "This fork of EricTheGreat25’s project brings athlete profiles, event schedules and sports news together. Visitors can search for athletes and explore upcoming events.",
    stack: ["React", "TypeScript", "Express", "Supabase"],
  },
  {
    title: "Digital Portfolio",
    repo: "portfolio",
    icon: CodeXml,
    category: "Personal website",

    description:
      "I built this site around an interactive terminal that walks through my background and projects. Vite generates the homepage ahead of time so visitors can read it while JavaScript loads.",
    stack: ["TanStack Start", "Vite", "Tailwind CSS", "Vercel"],
  },
];

const skills = [
  {
    name: "Backend & data",
    icon: Database,
    tools: "TypeScript, Node.js, NestJS, REST APIs, Prisma, PostgreSQL",
    example:
      "For CP360, I used the signing history on an equipment request to decide when a PDF receipt still needed a signature.",
  },
  {
    name: "Frontend development",
    icon: CodeXml,
    tools: "React, Next.js, JavaScript, Tailwind CSS",
    example:
      "I built the interactive terminal on this site and adapted the project previews for touchscreens, keyboards and reduced motion.",
  },
  {
    name: "Systems & programming",
    icon: Braces,
    tools: "C++, C#, .NET, Java, Data structures",
    example:
      "In coursework, I used pointers to manage memory in C++, wrote backend logic in C# and built class-based applications in Java.",
  },
  {
    name: "Networking",
    icon: Network,
    tools: "Cisco, TCP/IP, Subnetting, Routing",
    example:
      "I designed Cisco network topologies in class, divided networks into subnets and diagnosed connectivity issues with static and dynamic routes.",
  },
  {
    name: "Development & deployment",
    icon: Wrench,
    tools: "Git, Linux, Vite, Vercel",
    example:
      "When this portfolio deployed with a blank homepage, I changed the build to generate the HTML in advance and tested the published site at several screen sizes.",
  },
  {
    name: "Design & live production",
    icon: Video,
    tools: "OBS Studio, Figma, Photoshop, Illustrator, Premiere Pro",
    example:
      "At USC, I ran live broadcasts in OBS and troubleshot technical problems while events were on air. I also reviewed visuals for consistency across campaigns.",
  },
];

function ProfileTerminal() {
  const commands = [
    ["whoami", "Moses Andrew Salivio · Computer Engineering · CIT-U 2028 · Cebu, Philippines"],
    ["ls projects", projects.map((p) => p.title).join("\n")],
    ["cat skills.txt", skills.map((s) => s.name + " — " + s.tools).join("\n")],
    ["contact", email],
  ];
  const [active, setActive] = useState(0);
  return (
    <details>
      <summary>
        <Terminal size={18} /> Explore my profile in the terminal
      </summary>
      <div className="console">
        <div className="flex flex-wrap gap-3">
          {commands.map(([cmd], i) => (
            <button key={cmd} aria-pressed={active === i} onClick={() => setActive(i)}>
              {cmd}
            </button>
          ))}
        </div>
        <pre aria-live="polite">
          <span>moses@portfolio:~$ {commands[active][0]}</span>
          {"\n"}
          {commands[active][1]}
        </pre>
      </div>
    </details>
  );
}

function Navigation() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    function update() {
      let selected = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= Math.max(150, window.innerHeight * 0.3))
          selected = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
        selected = "contact";
      setCurrent(selected);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header>
      <a href="#top" className="logo" aria-label="Moses Andrew Salivio home">
        MS<span>.</span>
      </a>
      <nav aria-label="Main">
        {["Projects", "About", "Experience", "Skills"].map((label) => {
          const id = label.toLowerCase();
          return (
            <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}>
              {label}
            </a>
          );
        })}
      </nav>
      <a
        className="contact"
        aria-current={current === "contact" ? "location" : undefined}
        href="#contact"
      >
        Get in touch <ArrowUpRight size={17} />
      </a>
    </header>
  );
}

function EmailActions() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 2800);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it");
    }
  }
  return (
    <div className="email-actions">
      <a href={"mailto:" + email}>
        <Mail size={20} />
        {email}
      </a>
      <button onClick={copy}>
        {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
        <span role="status">{status || "Copy email"}</span>
      </button>
    </div>
  );
}

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="preview" aria-hidden="true">
      <div className="window-bar">
        <i />
        <i />
        <i />
      </div>
      {project.repo === "portfolio" ? (
        <div className="code-sample">
          <div>
            <strong>const</strong> developer = &#123;
          </div>
          <div>
            name: <strong>'Moses Salivio'</strong>,
          </div>
          <div>
            stack: <strong>'TypeScript'</strong>
          </div>
          <div>
            &#125;
            <i />
          </div>
        </div>
      ) : project.repo === "TraceTide" ? (
        <div className="water-chart">
          <div>
            <project.icon size={20} /> Signal inspector
          </div>
          <svg viewBox="0 0 180 50" fill="none" stroke="currentColor">
            <path
              d="M1 28L14 25 18 29 23 24 31 28 39 5 44 27 57 32 64 28 M86 32L95 24 101 29 134 29 145 23 155 43 162 23 178 26"
              pathLength="1"
              strokeWidth="2"
            />
            <path d="M65 5h20v38H65z" fill="#ffce7430" stroke="#ffce74" strokeDasharray="3 3" />
            <circle cx="39" cy="5" r="3" fill="#fc7373" />
            <circle cx="155" cy="43" r="3" fill="#fc7373" />
          </svg>
          <div>172 readings · 4 flags</div>
        </div>
      ) : project.repo === "RhizoGuard" ? (
        <div className="water-chart">
          <div>
            <project.icon size={20} /> Water conditions
          </div>
          <svg viewBox="0 0 180 50" fill="none" stroke="currentColor">
            <path opacity=".22" d="M0 9H180M0 25H180M0 41H180" />
            <path
              pathLength="1"
              strokeWidth="2"
              d="M1 38Q18 40 30 25T60 20T90 32T120 17T150 13T179 7"
            />
            <path
              pathLength="1"
              stroke="#77bbff"
              strokeWidth="2"
              d="M1 24Q18 12 30 19T60 34T90 23T120 32T150 28T179 23"
            />
          </svg>
          <div>Salinity · Water level</div>
        </div>
      ) : project.repo === "NumLock" ? (
        <div className="lock-panel">
          <div>
            <project.icon size={27} />
            Locked
          </div>
          <div className="keypad">
            {Array.from("123456789*0#").map((key) => (
              <i key={key}>{key}</i>
            ))}
          </div>
        </div>
      ) : project.repo === "local-athlete-spotlight" ? (
        <div className="stats">
          <div>
            <project.icon size={30} />
            <strong>Athlete profile</strong>
          </div>
          {[45, 66, 40, 76, 56, 88, 69, 100].map((height, i) => (
            <i key={i} style={{ height: height * 0.39, animationDelay: i * 45 + "ms" }} />
          ))}
        </div>
      ) : (
        <div className="inventory">
          <div>
            <project.icon size={22} />
            Equipment handover
          </div>
          <div>
            <Check size={14} /> Signature saved
          </div>
          <svg viewBox="0 0 170 30">
            <path
              pathLength="1"
              d="M4 24Q39 -12 22 21T46 9Q29 34 60 15T71 19Q63 28 84 18T96 21L160 14"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
function Index() {
  return (
    <div className="wrap" id="top">
      <Navigation />
      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">Computer Engineering Student</p>
            <h1>
              Moses Andrew
              <br />
              Salivio<span>.</span>
            </h1>
            <p className="intro">
              I build full-stack web applications with TypeScript, React and Node.js. As an intern
              at ContactPoint 360 Philippines, I helped build an asset inventory system for tracking
              equipment.
            </p>
            <p className="location">
              <MapPin size={16} /> Mandaue, Cebu, Philippines <i /> CIT-U ’28
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown size={17} />
              </a>
              <a href="/moses-salivio-resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText size={17} /> View résumé
              </a>
              <a href={github} aria-label="GitHub profile" className="social">
                <Github size={21} />
              </a>
            </div>
          </div>
          <div className="orbit">
            <div className="photo">
              <img src={portrait} alt="Moses Andrew Salivio" fetchPriority="high" />
            </div>
            <div className="satellites">
              <b />
              <b />
              <em />
              <em />
            </div>
          </div>
        </section>
        <section id="projects" className="block-section">
          <div className="heading">
            <h2>Projects</h2>
            <a href={github}>
              View GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="cards">
            {projects.map((p, i) => (
              <article key={p.repo} data-project={p.repo}>
                <div className="art">
                  <ProjectPreview project={p} />
                  <b>0{i + 1}</b>
                </div>
                <div className="copy">
                  <small>{p.category}</small>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul>
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a href={github + "/" + p.repo} aria-label={"View " + p.title + " on GitHub"}>
                      View code <ArrowUpRight size={16} />
                    </a>
                    {p.demo && (
                      <a
                        className="demo-link"
                        href={p.demo}
                        aria-label={"Try the " + p.title + " demo"}
                      >
                        Try demo <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="block-section bio" id="about">
          <div>
            <h2>About me</h2>
            <p className="lead">
              I’m a computer engineering student in Cebu. I like figuring out what happens between a
              click on a screen and a change in a database.
            </p>
            <p>
              During my internship at ContactPoint 360 Philippines, I worked on a small but
              frustrating part of equipment handovers. Someone who had already signed for an item
              could be asked to sign again. I updated the receipt process to reuse the signature on
              file.
            </p>
            <p>
              I also learned to troubleshoot under pressure at student events. When a livestream ran
              into trouble, I had to find the cause while keeping the rest of the team informed.
            </p>
            <p>
              I’m interested in backend and full-stack roles, especially opportunities to work on
              APIs and data pipelines.
            </p>
          </div>
          <aside aria-label="Education and honors">
            <h3>
              <GraduationCap size={24} /> Education &amp; honors
            </h3>
            <div>
              <small>2025 – 2028 · Expected</small>
              <h4>Cebu Institute of Technology – University</h4>
              <p>BS in Computer Engineering</p>
            </div>
            <div>
              <small>2023 – 2025</small>
              <h4>University of San Carlos</h4>
              <p>Computer Engineering coursework before transferring to CIT-U</p>
            </div>
            <div>
              <small>2017 – 2023</small>
              <h4>Baleno National High School</h4>
              <p>STEM track · Graduated with honors</p>
              <p className="award">
                <Trophy size={16} /> Athlete of the Year
              </p>
            </div>
          </aside>
        </section>
        <section className="block-section split" id="experience">
          <h2>Experience</h2>
          <div>
            <div className="entry">
              <small>June – August 2026 · Skyrise 4B</small>
              <h3>IT Staff / Programmer Intern · ContactPoint 360 Philippines</h3>
              <p>
                Our team built the CP360 Asset Inventory System to track equipment from purchase to
                handover. I worked on electronic signatures and PDF receipts so staff could verify
                who received each item from the request timeline.
              </p>
              <a href="#projects" className="mt-3">
                View project <ArrowUp size={15} />
              </a>
            </div>
            <div className="entry">
              <small>2023 – 2024</small>
              <h3>Creative Lead · USC Computer Engineering Creatives</h3>
              <p>
                I coordinated designers, logistics teams and technical crews for student events. I
                reviewed promotional materials across 10+ campaigns and managed live broadcasts.
              </p>
            </div>
            <div className="entry">
              <small>2021 – 2024</small>
              <h3>Technical &amp; Operations · Student Council</h3>
              <p>
                From senior high school through college, I helped student organizations divide up
                tasks, track deadlines and plan activities around class schedules.
              </p>
            </div>
          </div>
        </section>
        <section className="block-section" id="skills">
          <h2>Technical skills</h2>
          <div>
            <div className="skills">
              {skills.map(({ name, icon: Icon, tools, example }) => (
                <div key={name}>
                  <Icon size={22} />
                  <h3>{name}</h3>
                  <p>{example}</p>
                  <ul>
                    {tools.split(", ").map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ProfileTerminal />
          </div>
        </section>
        <section className="block-section" id="contact">
          <h2>Get in touch</h2>
          <p>Have a role or project in mind? Send me an email.</p>
          <EmailActions />
        </section>
      </main>
      <footer>
        © 2026 Moses Andrew Salivio
        <a href="#top">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
    </div>
  );
}

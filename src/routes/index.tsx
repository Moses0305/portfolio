import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowDown,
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
    title: "CP360 Asset Inventory",
    repo: "CP-360-Asset-Inventory",
    category: "Inventory management",
    icon: Package,
    description:
      "Teams can track equipment from purchase to handover. I added saved signatures to the request timeline and updated how the system generates signed PDF receipts.",
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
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
  { name: "Languages", icon: Braces, tools: "TypeScript, JavaScript, C++, C#, Java" },
  { name: "Frontend", icon: CodeXml, tools: "React, Next.js, Tailwind CSS" },
  {
    name: "Backend & data",
    icon: Database,
    tools: "Node.js, NestJS, Express, PostgreSQL, Prisma, Supabase",
  },
  { name: "Development tools", icon: Wrench, tools: "Git, Linux, Vite, Vercel" },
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
        {["Projects", "Experience", "Skills"].map((label) => {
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
              I build full-stack web applications with TypeScript. For CP360, I worked on equipment
              tracking, electronic signatures and signed PDF receipts.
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
            <h2>Selected projects</h2>
            <a href={github}>
              View GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="cards">
            {projects.map((p, i) => (
              <article key={p.repo}>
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
                  <a href={github + "/" + p.repo} aria-label={"View " + p.title + " on GitHub"}>
                    View code <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="block-section split" id="experience">
          <h2>Experience</h2>
          <div>
            <div className="entry">
              <small>2023 – 2024</small>
              <h3>Creative Lead · USC CpE Creatives</h3>
              <p>
                I ran live streams in OBS, resolved technical issues during events and reviewed
                digital assets across 10+ campaigns.
              </p>
            </div>
            <div className="entry">
              <small>2021 – 2024</small>
              <h3>Technical &amp; Operations · Student Council</h3>
              <p>I coordinated team workflows and projects across student organizations.</p>
            </div>
            <div className="entry">
              <small>Expected 2028</small>
              <h3>Computer Engineering · CIT-U</h3>
              <p>Cebu Institute of Technology – University</p>
            </div>
          </div>
        </section>
        <section className="block-section split" id="skills">
          <h2>Technical skills</h2>
          <div>
            <div className="skills">
              {skills.map(({ name, icon: Icon, tools }) => (
                <div key={name}>
                  <Icon size={22} />
                  <h3>{name}</h3>
                  <p>{tools}</p>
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

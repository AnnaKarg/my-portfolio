import React from 'react';

function Portfolio({ title }) {
  const skills = [
    { cat: "Languages", items: ["JavaScript", "Python", "Java", "HTML5", "CSS3", "SQL"] },
    { cat: "Frontend", items: ["React.js", "CSS", "Tailwind CSS", "Responsive Web Design"] },
    { cat: "Backend", items: ["FastAPI", "REST APIs", "PHP", "Laravel", "Pydantic", "PyJWT", "Bcrypt"] },
    { cat: "Databases", items: ["PostgreSQL", "MySQL", "SQLite"] },
    { cat: "Tools & DevOps", items: ["Git", "GitHub", "Docker", "Docker Compose", "Vercel", "Render", "VS Code"] },
    { cat: "AI / LLMs", items: ["LangGraph", "LangChain", "Groq", "LangSmith", "Multi-Agent Orchestration", "AST Static Analysis"] }
  ];

  const projects = [
    {
      name: "AI Python Tutor (Thesis Project)",
      status: ["Completed"],
      tech: "Python, FastAPI, LangGraph, LangChain, Groq, React, Monaco Editor, PostgreSQL (Neon), LangSmith",
      desc: "Designed and built a multi-agent pipeline (Mentor, Debugger, Assessor) using LangGraph for personalized Python tutoring. Combined deterministic static code analysis (AST parsing) with LLM reasoning to verify solutions and prevent hallucinations.",
      link: "https://my-thesis-nine.vercel.app"
    },
    {
      name: "Gamified Calendar Application",
      status: ["Completed"],
      tech: "React, Tailwind CSS, Python, FastAPI, PostgreSQL (Neon), SQLAlchemy, Pydantic, PyJWT, Bcrypt, Docker",
      desc: "Developed a full-stack RPG-inspired productivity calendar featuring XP/leveling, streaks, daily quests, 12 database-driven achievements, and HTML5 drag-and-drop time-boxing, secured with JWT authentication and rate-limited REST APIs.",
      link: "https://gamified-calendar-frontend.onrender.com"
    },
    {
      name: "Weather Forecast Collector",
      status: ["Completed"],
      tech: "PHP 8.3, Laravel, PostgreSQL, Docker Compose, Eloquent ORM, REST APIs, Blade",
      desc: "Built a containerized weather data collection service that schedules daily ingestion of hourly and daily forecasts from multiple external providers (Open-Meteo, WeatherAPI), normalizes payloads via the Strategy Pattern, and serves historical snapshots through a filterable web viewer and rate-limited REST API.",
      link: "https://github.com/AnnaKarg/Weather-forecast-collector"
    },
    {
      name: "Online Backgammon Game",
      status: ["Team Project", "Completed"],
      tech: "JavaScript, HTML5, CSS3, REST APIs, JSON, PHP, MySQL",
      desc: "Developed the frontend for a multiplayer online board game (Plakoto variant) in a team project, building an interactive UI for board rendering, dice rolls, piece movements, and asynchronous communication with a RESTful PHP/MySQL backend via JSON payloads and token authentication.",
      link: "https://users.iee.ihu.gr/~iee2021011/"
    },
    {
      name: "Personalized Online CV",
      status: ["Completed"],
      tech: "React.js, CSS3, Vercel",
      desc: "Built a clean personal portfolio web app featuring dark/light mode toggles, global state management, and dynamic bilingual support.",
      link: "https://my-portfolio-puce-theta-45.vercel.app"
    }
  ];

  const statusColors = {
    "Completed": "#22c55e",
    "In Progress": "#f59e0b",
    "Team Project": "#818cf8"
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>{title}</h1>

      <div style={techStackWrapStyle}>
        <h2 style={techStackHeadingStyle}>Tech Stack</h2>
        {skills.map((group, i) => (
          <div key={i} style={techCategoryStyle}>
            <span style={techCatLabelStyle}>{group.cat}</span>
            <div style={pillRowStyle}>
              {group.items.map((item, j) => (
                <span key={j} style={pillStyle}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ ...techStackHeadingStyle, marginBottom: '16px' }}>Projects</h2>
      <div style={gridStyle}>
        {projects.map((proj, index) => (
          <div key={index} style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2 style={projNameStyle}>{proj.name}</h2>
              <div style={statusGroupStyle}>
                {proj.status.map((s, i) => (
                  <span key={i} style={{
                    ...statusStyle,
                    color: statusColors[s] || 'var(--muted-text)',
                    borderColor: statusColors[s] ? `${statusColors[s]}66` : 'var(--border-color)',
                    background: statusColors[s] ? `${statusColors[s]}1A` : 'var(--surface-color)'
                  }}>
                    <span style={{
                      ...statusDotStyle,
                      background: statusColors[s] || 'var(--muted-text)'
                    }} />
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <p style={techStyle}><strong>Tech Stack:</strong> {proj.tech}</p>
            <p style={descStyle}>{proj.desc}</p>
            <a href={proj.link} target="_blank" rel="noreferrer" style={linkStyle}>
              Explore Project ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- STYLES ---
const containerStyle = {
  width: '100%',
  maxWidth: '980px',
  boxSizing: 'border-box',
  padding: 'clamp(32px, 5vh, 44px) clamp(20px, 4vw, 48px)',
  color: 'var(--text-color)',
  background: 'var(--surface-color)',
  border: '1px solid var(--border-color)',
  borderRadius: '12px',
  boxShadow: 'var(--surface-shadow)'
};

const titleStyle = {
  fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
  fontWeight: 800,
  marginBottom: '24px',
  textAlign: 'left'
};

const gridStyle = {
  display: 'grid',
  gap: '20px',
  textAlign: 'left'
};

const techStackWrapStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  marginBottom: '32px',
  paddingBottom: '28px',
  borderBottom: '1px solid var(--border-color)'
};

const techStackHeadingStyle = {
  margin: 0,
  fontSize: '0.9rem',
  fontWeight: 800,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'var(--muted-text)'
};

const techCategoryStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
};

const techCatLabelStyle = {
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'var(--accent-color)'
};

const pillRowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px'
};

const pillStyle = {
  fontSize: '0.85rem',
  fontWeight: 600,
  padding: '5px 14px',
  borderRadius: '999px',
  background: 'transparent',
  border: '1px solid var(--border-color)',
  color: 'var(--text-color)'
};

const cardStyle = {
  padding: '20px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  background: 'var(--bg-color)',
};

const cardHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '10px',
  marginBottom: '8px'
};

const projNameStyle = {
  margin: 0,
  fontSize: '1.25rem',
  fontWeight: 700
};

const statusGroupStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px'
};

const statusStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '0.8rem',
  padding: '4px 10px',
  borderRadius: '999px',
  border: '1px solid var(--border-color)',
  fontWeight: 600,
  color: 'var(--muted-text)'
};

const statusDotStyle = {
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  flexShrink: 0
};

const techStyle = {
  margin: '0 0 12px 0',
  fontSize: '0.9rem',
  color: 'var(--accent-color)'
};

const descStyle = {
  margin: '0 0 16px 0',
  fontSize: '0.95rem',
  lineHeight: '1.5',
  color: 'var(--muted-text)'
};

const linkStyle = {
  fontSize: '0.9rem',
  fontWeight: 600,
  color: 'var(--text-color)',
  textDecoration: 'none',
  borderBottom: '1px solid var(--text-color)'
};

export default Portfolio;
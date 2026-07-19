const skillGroups = [
  {
    title: "Operating Systems",
    items: ["Windows 11", "Linux (Ubuntu)"],
  },
  {
    title: "Networking",
    items: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "Subnetting",
      "LAN/WAN",
      "Router & Switch Configuration",
    ],
  },
  {
    title: "Tools",
    items: [
      "Active Directory (Entra ID)",
      "Microsoft 365",
      "UltraViewer",
      "Hyper Backup",
      "Synology NAS",
      "UAT Testing",
      "VMware",
      "Kaspersky Cloud Antivirus",
    ],
  },
  {
    title: "Other",
    items: ["Python", "SQL"],
  },
];

const experiences = [
  {
    role: "IT Support",
    company: "Open System Matrix Sdn. Bhd.",
    period: "March 2026 - Present",
    bulletPoints: [
      "Performed PC maintenance, server patching, system upgrades, and troubleshooting across 10+ sites, supporting 200+ end users to ensure minimal downtime.",
      "Conducted Wi-Fi site surveys using NetSpot to analyze coverage, interference, and signal strength, optimizing wireless network performance.",
      "Managed and monitored 30+ servers and backups on Synology NAS systems using Hyper Backup, ensuring data integrity and successful recovery.",
      "Configured Outlook email accounts using POP3/IMAP, including mailbox permissions and distribution lists.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Lifewood Data Technology Ltd.",
    period: "Sep 2024 - Jan 2026",
    bulletPoints: [
      "Performed structured validation and quality assurance checks on internal platforms to maintain operational integrity.",
      "Monitored workflow performance and operational metrics to ensure compliance with project standards and SLA requirements.",
      "Generated weekly technical and performance reports to support management visibility and operational decision-making.",
      "Assisted in onboarding and guiding 20+ team members on system tools and operational procedures.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Nexasoft Sdn Bhd.",
    period: "Jun 2023 - Nov 2023",
    bulletPoints: [
      "Conducted User Acceptance Testing (UAT) to identify functional issues and ensure system readiness before release.",
      "Investigated and troubleshot application-level bugs in collaboration with development teams.",
      "Documented system requirements and testing outcomes to improve deployment stability.",
    ],
  },
];

const matrixColumns = Array.from({ length: 36 }, (_, index) => index);
const matrixChars =
  "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950/98 text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {matrixColumns.map((column) => (
          <div
            key={column}
            className="matrix-column absolute top-[-30%] flex flex-col gap-[1px] text-[12px] leading-[0.95] text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]"
            style={{
              left: `${(column / (matrixColumns.length - 1)) * 100}%`,
              animationDuration: `${4 + (column % 6) * 0.9}s`,
              animationDelay: `${(column % 7) * 0.3}s`,
              opacity: 0.45 + (column % 4) * 0.14,
            }}
          >
            {Array.from({ length: 18 + (column % 6) }, (_, row) => (
              <span
                key={`${column}-${row}`}
                className="matrix-char inline-block"
                style={
                  {
                    "--matrix-char-delay": `${(column + row) * 0.04}s`,
                    "--matrix-char-duration": `${1.4 + ((column + row) % 5) * 0.12}s`,
                  } as any
                }
              >
                {matrixChars[(column * 2 + row) % matrixChars.length]}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
        <nav className="sticky top-4 z-20 flex flex-wrap gap-3 rounded-full border border-slate-700 bg-slate-950/95 px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm">
          {[
            ["Summary", "#summary"],
            ["Skills", "#skills"],
            ["Experience", "#experience"],
            ["Education", "#education"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="rounded-full border border-slate-700 bg-slate-950/90 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <header className="rounded-3xl bg-slate-950/95 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] border border-slate-800">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                Resume
              </p>
              <h1 className="mt-3 text-4xl font-semibold sm:text-5xl text-white">
                Muhammad Haikal Nasrizal
              </h1>
              <h2 className="mt-2 text-xl font-medium text-slate-300">
                IT Support Specialist
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                IT support and networking professional with experience managing
                multi-site infrastructure, end-user support, server maintenance,
                backup operations, and wireless optimization.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-950/95 p-6 text-sm text-slate-300 border border-slate-800">
              <p>Cyberjaya • 017-2159604</p>
              <a
                href="mailto:haikalnasrizal321@gmail.com"
                className="mt-4 block text-slate-200 transition hover:text-white"
              >
                haikalnasrizal321@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/muhammad-haikal-nasrizal/"
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-slate-200 transition hover:text-white"
              >
                linkedin.com/in/muhammad-haikal-nasrizal/
              </a>
            </div>
          </div>
        </header>

        <section
          id="summary"
          className="grid gap-6 rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.4)] lg:grid-cols-[1.3fr_0.7fr]"
        >
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Professional Summary
            </h3>
            <p className="mt-3 text-base leading-7 text-slate-300">
              Dedicated IT professional with experience in end-user support,
              infrastructure maintenance, network monitoring, and backup
              management across multi-site environments. Strong in
              troubleshooting Windows systems, supporting 200+ users, and
              improving wireless performance through hands-on site survey
              analysis.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/90 p-5">
            <h4 className="text-lg font-semibold text-slate-200">Highlights</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>• 200+ end users supported</li>
              <li>• 10+ sites maintained</li>
              <li>• 30+ servers and NAS backups monitored</li>
              <li>• Wi-Fi optimization and troubleshooting</li>
            </ul>
          </div>
        </section>

        <section
          id="skills"
          className="rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.4)]"
        >
          <h3 className="text-2xl font-semibold text-white">
            Technical Skills
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-700 bg-slate-950/90 p-5"
              >
                <h4 className="text-lg font-semibold text-slate-200">
                  {group.title}
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {group.items.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.4)]"
        >
          <h3 className="text-2xl font-semibold text-white">Work Experience</h3>
          <div className="mt-6 space-y-5">
            {experiences.map((experience) => (
              <article
                key={experience.role}
                className="rounded-2xl border border-slate-700 bg-slate-950/90 p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-white">
                      {experience.role}
                    </h4>
                    <p className="text-sm text-slate-300">
                      {experience.company}
                    </p>
                  </div>
                  <p className="text-sm text-slate-400">{experience.period}</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
                  {experience.bulletPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="grid gap-6 rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.4)] lg:grid-cols-2"
        >
          <div>
            <h3 className="text-2xl font-semibold text-white">Education</h3>
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950/90 p-5">
              <h4 className="text-lg font-semibold text-white">
                Bachelor’s Degree in Computer Science (Cybersecurity)
              </h4>
              <p className="mt-2 text-sm text-slate-300">
                Universiti Tenaga Nasional (UNITEN), Bangi
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Certifications
            </h3>
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950/90 p-5 text-sm leading-7 text-slate-300">
              <p>
                • Cisco CCNA: Switching, Routing, and Wireless Essentials - 2024
              </p>
              <p>• Technical Support Fundamentals (Google) - 2025</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

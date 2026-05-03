const teamMembers = [
  {
    name: "Mbah Mbanwei",
    role: "Team Lead",
    contribution: "Coordinated team cost strategy and communication.",
  },
  {
    name: "William Kimbrell",
    role: "Planning",
    contribution: "Contributed the WBS, project schedule, and milestones.",
  },
  {
    name: "Nasimul Labib",
    role: "Features and Risk",
    contribution: "Contributed the feature set and risk section.",
  },
  {
    name: "Andrew Lusk",
    role: "Goals and Summary",
    contribution: "Contributed the introduction, goals, summary, and editing.",
  },
];

const improvementAreas = [
  "Transparency into project progress",
  "Effort distribution",
  "Task management",
  "Decision making through reporting and alerts",
];

const metrics = [
  {
    objective: "Improve Tracking",
    metric: "% logged hours / actual hours",
    target: ">= 90% accuracy",
  },
  {
    objective: "Increase Productivity",
    metric: "Task completion rate",
    target: ">= 20% improvement",
  },
  {
    objective: "Reduce Scheduling Conflicts",
    metric: "Conflict detection rate",
    target: ">= 90% detection and prevention",
  },
  {
    objective: "Usability",
    metric: "User satisfaction score",
    target: ">= 4/5",
  },
];

const modules = [
  {
    name: "General Information",
    description:
      "Create and maintain core project records, including project title, owner, team members, status, target dates, and risks.",
  },
  {
    name: "Requirements",
    description:
      "Capture and update functional and non-functional requirements so every project keeps a clear baseline.",
  },
  {
    name: "Effort Tracking",
    description:
      "Log hours by development phase and deliverable to compare planned and actual effort over time.",
  },
  {
    name: "Reporting",
    description:
      "Generate summaries for hours, progress, requirement status, and management review metrics.",
  },
  {
    name: "Schedule",
    description:
      "Create and maintain milestones, deadlines, and day-to-day scheduling information.",
  },
  {
    name: "Risk",
    description:
      "Record, prioritize, and monitor schedule, resource, and scope risks before they become project issues.",
  },
  {
    name: "Alerts",
    description:
      "Notify the project manager when conflicts, missed milestones, or effort overruns are detected.",
  },
  {
    name: "Export",
    description:
      "Export reports and project summaries to PDF or CSV for review, communication, and submission.",
  },
];

const outOfScope = [
  "Mobile application",
  "Third-party integrations such as Jira, Monday, or Confluence",
  "Advanced AI analytics as part of this semester delivery",
];

const deliverables = [
  {
    title: "Project Quick Plan",
    description:
      "The initial concept document covering the idea, development steps, and early schedule and cost assessment.",
  },
  {
    title: "Comprehensive Plan",
    description:
      "A more rigorous planning package with clearer deadlines, structured analysis, and documented controls.",
  },
  {
    title: "Working Project Management System",
    description:
      "A completed product with requirement entry, effort tracking, reporting, testing results, documentation, and demo support.",
  },
];

const wbs = [
  {
    label: "Planning",
    items: "Requirements gathering, scope baseline, KPI definition, and early risk identification.",
  },
  {
    label: "Design",
    items: "Architecture, interface structure, prototype review, and data model design.",
  },
  {
    label: "Development",
    items: "Core records, requirements module, hour logging, scheduling, alerts, and reporting logic.",
  },
  {
    label: "Verification",
    items: "Module testing, user acceptance testing, defect resolution, and reporting validation.",
  },
  {
    label: "Closeout",
    items: "Documentation, final delivery, presentation readiness, deployment, and submission.",
  },
];

const costRows = [
  { task: "Requirements Analysis", hours: 15, cost: 1620 },
  { task: "Design", hours: 30, cost: 3240 },
  { task: "Coding", hours: 60, cost: 6480 },
  { task: "Testing", hours: 40, cost: 4320 },
  { task: "Documentation", hours: 20, cost: 2160 },
  { task: "Project Management", hours: 15, cost: 1620 },
];

const facilityStrategies = [
  "Use existing university or company hardware before buying anything new.",
  "Lean on student licenses and open-source tools such as GitHub and IntelliJ Community.",
  "Reduce space overhead by relying on remote collaboration tools like Zoom, Teams, and Slack.",
];

const managementStrategies = [
  "Keep training targeted and low-cost through online or self-paced materials.",
  "Replace routine travel with virtual meetings and reserve in-person sessions for critical events.",
  "Use agile iterations and tracking tools to surface delays early and limit rework.",
];

const peopleStrategies = [
  "Assign tasks by skill fit so complex design and coding work land with the strongest contributors.",
  "Reduce rework through early testing and code review during implementation rather than after it.",
  "Break work into smaller milestones with firm deadlines to reduce drift and overtime.",
];

const schedule = [
  {
    phase: "Requirements",
    task: "Gather and finalize requirements",
    duration: "Week 1",
    dependencies: "None",
  },
  {
    phase: "Design",
    task: "Architecture and UI prototyping",
    duration: "Weeks 2-3",
    dependencies: "Requirements",
  },
  {
    phase: "Coding",
    task: "Implement core product features",
    duration: "Weeks 4-5",
    dependencies: "Design",
  },
  {
    phase: "Testing",
    task: "User acceptance testing and issue resolution",
    duration: "Weeks 6-8",
    dependencies: "Prototype and implementation",
  },
  {
    phase: "Implementation",
    task: "Go-live planning",
    duration: "Week 9",
    dependencies: "Testing",
  },
  {
    phase: "Documentation",
    task: "Finalize documentation",
    duration: "Week 10",
    dependencies: "Testing",
  },
  {
    phase: "Delivery",
    task: "Final delivery",
    duration: "Week 11",
    dependencies: "Documentation",
  },
];

const milestones = [
  "SRS agreed on by all stakeholders",
  "Prototype design complete",
  "UAT complete",
  "Final delivery",
];

const communication = [
  {
    tool: "GroupMe",
    purpose: "Quick updates",
    frequency: "Every 3 days minimum, daily when needed",
  },
  {
    tool: "Discord",
    purpose: "Active collaboration",
    frequency: "Daily during active phases",
  },
  {
    tool: "Teams",
    purpose: "Meetings",
    frequency: "Weekly",
  },
];

const risks = [
  {
    id: "R1",
    description:
      "Uneven team participation or missed responsibilities delay deliverables.",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Define ownership at each phase, review progress weekly, document contributions, and reassign blocked work early.",
  },
  {
    id: "R2",
    description:
      "Technology, software, or version-control issues slow implementation or break collaboration.",
    likelihood: "Medium",
    impact: "Medium",
    mitigation:
      "Use a familiar stack, set up the environment early, prototype quickly, and keep setup notes and backups.",
  },
  {
    id: "R3",
    description:
      "The effort needed for tracking, calculations, and reporting is underestimated.",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Prioritize core data and reporting logic first, validate with sample data, and reduce lower-priority enhancements if needed.",
  },
  {
    id: "R4",
    description:
      "Late integration defects or incomplete testing create quality issues near the deadline.",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Integrate frequently, test each module as it is completed, reserve end-stage testing time, and keep a submission buffer.",
  },
];

const assumptions = [
  "All team members have access to the selected development tools and communication platforms.",
  "The team can meet virtually or in person at least once per week.",
  "The minimum required assignment features remain the baseline grading scope.",
  "Instructor deadlines remain February 22, 2026, March 22, 2026, and May 3, 2026.",
];

const chapterLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#scope", label: "Scope" },
  { href: "#delivery", label: "Delivery" },
  { href: "#cost", label: "Cost" },
  { href: "#schedule", label: "Schedule" },
  { href: "#communication", label: "Communication" },
  { href: "#risks", label: "Risks" },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);

const totalHours = costRows.reduce((sum, row) => sum + row.hours, 0);
const totalCost = costRows.reduce((sum, row) => sum + row.cost, 0);
const highestCostRow = costRows.reduce((largest, row) =>
  row.cost > largest.cost ? row : largest,
);

const heroSignals = [
  {
    label: "Planned Hours",
    value: `${totalHours}`,
    note: "Tracked across six delivery categories",
  },
  {
    label: "Budget",
    value: formatCurrency(totalCost),
    note: "Labor is the primary cost driver",
  },
  {
    label: "Largest Cost Area",
    value: highestCostRow.task,
    note: formatCurrency(highestCostRow.cost),
  },
  {
    label: "Final Delivery",
    value: "Week 11",
    note: "After documentation is complete",
  },
];

function SectionHeading({ eyebrow, title, copy, tone = "default" }) {
  return (
    <div className={`section-heading section-heading-${tone}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}

function App() {
  return (
    <div className="site-frame">
      <div className="page-shell">
        <header className="hero">
          <nav className="topbar">
            <span className="brand-mark">PMS / Group 4</span>
            <div className="topbar-links">
              <a href="#overview">Overview</a>
              <a href="#cost">Cost</a>
              <a href="#schedule">Schedule</a>
              <a href="#risks">Risks</a>
            </div>
          </nav>

          <div className="hero-layout">
            <div className="hero-main">
              <p className="eyebrow">Comprehensive Plan</p>
              <h1>Project Management System</h1>
              <p className="hero-subtitle">
                A semester-ready management platform concept that keeps
                requirements, effort, schedules, reporting, and risks visible
                from start to final delivery.
              </p>

              <div className="hero-abstract">
                <p>
                  The system is designed for project managers who need a clear,
                  simple interface that walks users through project work,
                  surfaces conflicts early, and supports reporting-based
                  decisions without a heavy training burden.
                </p>
              </div>

              <div className="signal-grid">
                {heroSignals.map((signal) => (
                  <article className="signal-card" key={signal.label}>
                    <span>{signal.label}</span>
                    <strong>{signal.value}</strong>
                    <p>{signal.note}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="hero-side">
              <div className="side-panel">
                <p className="panel-label">Plan Snapshot</p>
                <ul className="snapshot-list">
                  <li>
                    <span>Date</span>
                    <strong>March 22, 2026</strong>
                  </li>
                  <li>
                    <span>Course</span>
                    <strong>Software Project Management</strong>
                  </li>
                  <li>
                    <span>Target</span>
                    <strong>Web-based project management system</strong>
                  </li>
                </ul>
              </div>

              <div className="side-panel">
                <p className="panel-label">Contributors</p>
                <ul className="team-list">
                  {teamMembers.map((member) => (
                    <li key={member.name}>
                      <div>
                        <strong>{member.name}</strong>
                        <span>{member.role}</span>
                      </div>
                      <p>{member.contribution}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </header>

        <main className="main-layout">
          <aside className="chapter-rail">
            <p>Contents</p>
            <nav>
              {chapterLinks.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="content-stack">
            <section className="section" id="overview">
              <SectionHeading
                eyebrow="Project Goals"
                title="Built to improve project visibility, control, and execution"
                copy="This system improves how a team tracks work, distributes effort, manages tasks, and responds to problems using structured reporting and alerts."
              />

              <div className="overview-grid">
                <article className="purpose-panel">
                  <h3>What the platform is meant to do</h3>
                  <p>
                    The product combines project records, requirement management,
                    schedule visibility, effort logging, and risk monitoring into
                    one operational view for software projects.
                  </p>
                  <ul className="purpose-list">
                    {improvementAreas.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="kpi-panel">
                  <div className="kpi-header">
                    <p className="panel-label">Performance Targets</p>
                    <span>Semester KPI board</span>
                  </div>
                  <div className="kpi-rows">
                    {metrics.map((item) => (
                      <div className="kpi-row" key={item.objective}>
                        <div>
                          <strong>{item.objective}</strong>
                          <p>{item.metric}</p>
                        </div>
                        <span>{item.target}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </section>

            <section className="section" id="scope">
              <div className="section-banner">
                <SectionHeading
                  eyebrow="System Functionalities"
                  title="The in-scope product is focused, practical, and grading-ready"
                  copy="The core delivery is a web-based planning and tracking system that prioritizes clarity, traceability, and reporting over integrations or speculative features."
                />

                <aside className="scope-note">
                  <p className="panel-label">Out of Scope</p>
                  <ul>
                    {outOfScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </aside>
              </div>

              <div className="module-grid">
                {modules.map((module, index) => (
                  <article className="module-tile" key={module.name}>
                    <span className="tile-number">0{index + 1}</span>
                    <h3>{module.name}</h3>
                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="section" id="delivery">
              <SectionHeading
                eyebrow="Deliverables and WBS"
                title="The plan moves from concept to working system"
                copy="Three major deliverables are supported by a five-part work breakdown structure that maps directly into the semester schedule."
              />

              <div className="delivery-grid">
                <div className="deliverable-stack">
                  {deliverables.map((item, index) => (
                    <article className="deliverable-row" key={item.title}>
                      <span>0{index + 1}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>

                <article className="wbs-panel">
                  <p className="panel-label">Work Breakdown Structure</p>
                  <div className="wbs-list">
                    {wbs.map((item, index) => (
                      <div className="wbs-item" key={item.label}>
                        <span>{index + 1}</span>
                        <div>
                          <h3>{item.label}</h3>
                          <p>{item.items}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </section>

            <section className="section" id="cost">
              <SectionHeading
                eyebrow="Cost Assessment"
                title="Labor-driven budgeting with clear pressure points"
                copy="The total plan assumes 180 hours and a budget of $19,440, with coding and testing driving the largest share of cost."
              />

              <div className="cost-overview">
                <article className="cost-feature">
                  <p className="panel-label">Budget Focus</p>
                  <h3>{formatCurrency(totalCost)}</h3>
                  <p>
                    Planned across {totalHours} total hours, with{" "}
                    {highestCostRow.task.toLowerCase()} as the largest single cost
                    area.
                  </p>
                </article>

                <article className="cost-table-panel">
                  <table>
                    <thead>
                      <tr>
                        <th>Task</th>
                        <th>Hours</th>
                        <th>Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {costRows.map((row) => (
                        <tr key={row.task}>
                          <td>{row.task}</td>
                          <td>{row.hours}</td>
                          <td>{formatCurrency(row.cost)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>
              </div>

              <div className="bars-panel">
                {costRows.map((row) => {
                  const width = (row.cost / totalCost) * 100;

                  return (
                    <div className="bar-row" key={row.task}>
                      <div className="bar-labels">
                        <span>{row.task}</span>
                        <strong>{formatCurrency(row.cost)}</strong>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="strategy-grid">
                <article className="strategy-panel">
                  <p className="panel-label">Facilities Costs</p>
                  <ul>
                    {facilityStrategies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="strategy-panel">
                  <p className="panel-label">Management Costs</p>
                  <ul>
                    {managementStrategies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="strategy-panel">
                  <p className="panel-label">People Costs</p>
                  <ul>
                    {peopleStrategies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </section>

            <section className="section" id="schedule">
              <SectionHeading
                eyebrow="Development Process"
                title="An 11-week schedule with visible dependencies"
                copy="The delivery plan moves linearly from requirements to final submission, with testing and documentation positioned to leave room for correction before the deadline."
              />

              <div className="schedule-grid">
                <div className="schedule-line">
                  {schedule.map((item, index) => (
                    <article className="schedule-step" key={item.phase}>
                      <span className="schedule-index">0{index + 1}</span>
                      <div className="schedule-copy">
                        <p className="schedule-duration">{item.duration}</p>
                        <h3>{item.phase}</h3>
                        <p>{item.task}</p>
                        <small>Depends on: {item.dependencies}</small>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="milestone-panel">
                  <div className="milestone-block">
                    <p className="panel-label">Key Milestones</p>
                    <ul className="milestone-list">
                      {milestones.map((milestone) => (
                        <li key={milestone}>{milestone}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="milestone-block">
                    <p className="panel-label">Published Deadlines</p>
                    <ul className="deadline-list">
                      <li>02/22/2026</li>
                      <li>03/22/2026</li>
                      <li>05/03/2026</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="section" id="communication">
              <SectionHeading
                eyebrow="Communication Plan"
                title="A light process for staying coordinated"
                copy="Quick updates happen in chat, active collaboration happens daily during build phases, and a weekly meeting rhythm keeps the whole project aligned."
              />

              <div className="communication-grid">
                {communication.map((item) => (
                  <article className="communication-panel" key={item.tool}>
                    <h3>{item.tool}</h3>
                    <p>{item.purpose}</p>
                    <strong>{item.frequency}</strong>
                  </article>
                ))}
              </div>
            </section>

            <section className="section risk-section" id="risks">
              <div className="risk-shell">
                <SectionHeading
                  eyebrow="Risk Assessment"
                  title="The largest threats are effort, coordination, and late-stage quality"
                  copy="The plan addresses the four highest risks with early ownership, environment setup, frequent integration, and protected testing time."
                  tone="light"
                />

                <div className="risk-grid">
                  {risks.map((risk) => (
                    <article className="risk-panel" key={risk.id}>
                      <div className="risk-meta">
                        <span>{risk.id}</span>
                        <p>
                          {risk.likelihood} likelihood / {risk.impact} impact
                        </p>
                      </div>
                      <h3>{risk.description}</h3>
                      <p>{risk.mitigation}</p>
                    </article>
                  ))}
                </div>

                <article className="assumptions-panel">
                  <p className="panel-label">Assumptions</p>
                  <ul>
                    {assumptions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </section>
          </div>
        </main>

        <footer className="closing-panel">
          <div>
            <p className="panel-label">Summary</p>
            <h2>
              A project plan built for accountability, visibility, and practical
              delivery.
            </h2>
          </div>
          <div className="closing-copy">
            <p>
              This comprehensive plan connects goals, scope, schedule, budget,
              communication, and risk control into one project narrative for the
              final semester delivery.
            </p>
            <p>
              Reference: Tsui, Frank. <em>Managing Systems and IT Projects.</em>{" "}
              Jones & Bartlett Learning, 2010.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

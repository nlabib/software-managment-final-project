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
      "Create and maintain project title, owner, team members, status, dates, and project risks.",
  },
  {
    name: "Requirements",
    description:
      "Capture and update functional and non-functional requirements with a traceable baseline.",
  },
  {
    name: "Effort Tracking",
    description:
      "Log hours by development phase and deliverable to compare planned versus actual effort.",
  },
  {
    name: "Reporting",
    description:
      "Generate summaries for hours, progress, requirement status, and management review metrics.",
  },
  {
    name: "Schedule",
    description:
      "Maintain schedules, milestones, and deadlines that support project planning and execution.",
  },
  {
    name: "Risk",
    description:
      "Record, prioritize, and monitor schedule, resource, and scope risks before they escalate.",
  },
  {
    name: "Alerts",
    description:
      "Notify project managers about schedule conflicts, missed milestones, and effort overruns.",
  },
  {
    name: "Export",
    description:
      "Export project summaries and reports to PDF or CSV for review, grading, and stakeholder sharing.",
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
      "Initial concept document covering the project idea, major steps, and early schedule and cost assessments.",
  },
  {
    title: "Comprehensive Plan",
    description:
      "A more detailed planning package with rigid deadlines, structured analysis, and chart-driven organization.",
  },
  {
    title: "Working Project Management System",
    description:
      "A completed product implementing requirement entry, effort tracking, reporting, testing results, and final demo materials.",
  },
];

const wbs = [
  {
    label: "1. Planning",
    items: "Requirements gathering, scope baseline, KPI definition, risk identification",
  },
  {
    label: "2. Design",
    items: "Architecture decisions, UI wireframes, prototype review, data model design",
  },
  {
    label: "3. Development",
    items: "Core project records, requirements module, effort logging, schedule and alert logic",
  },
  {
    label: "4. Verification",
    items: "Module testing, UAT, defect resolution, reporting validation with sample data",
  },
  {
    label: "5. Closeout",
    items: "Documentation, final delivery, presentation, deployment, and submission",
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
  "Use existing university or company hardware before purchasing anything new.",
  "Favor student licenses and open-source tools such as GitHub and IntelliJ Community.",
  "Reduce office overhead by relying on remote collaboration tools like Zoom, Teams, and Slack.",
];

const managementStrategies = [
  "Keep training targeted and low-cost through online or self-paced materials.",
  "Replace routine travel with virtual meetings and reserve in-person meetings for critical needs.",
  "Use agile iterations and tracking tools to detect issues early and reduce rework.",
];

const peopleStrategies = [
  "Assign work by skill level so complex design and coding work lands with the strongest fit.",
  "Reduce rework through early testing and code reviews during implementation, not after it.",
  "Break work into smaller milestones with clear deadlines to limit overtime and schedule drift.",
  "Focus efficiency improvements on coding and testing because they represent the largest labor cost.",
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
  "SRS agreed on by stakeholders",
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
  "Instructor deadlines stay as published: February 22, 2026, March 22, 2026, and May 3, 2026.",
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);

const totalHours = costRows.reduce((sum, row) => sum + row.hours, 0);
const totalCost = costRows.reduce((sum, row) => sum + row.cost, 0);

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <span className="brand">Project Management System</span>
          <div className="nav-links">
            <a href="#scope">Scope</a>
            <a href="#cost">Cost</a>
            <a href="#schedule">Schedule</a>
            <a href="#risks">Risks</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Comprehensive Plan</p>
            <h1>Group 4 built a semester-ready project plan for a software-focused management platform.</h1>
            <p className="lead">
              The system tracks requirements, people, effort, schedules, risks,
              and reporting so project managers can see progress clearly and act
              before issues become expensive.
            </p>

            <div className="hero-meta">
              <div>
                <span className="meta-label">Date</span>
                <strong>March 22, 2026</strong>
              </div>
              <div>
                <span className="meta-label">Team</span>
                <strong>Group 4</strong>
              </div>
            </div>
          </div>

          <aside className="hero-panel">
            <p className="panel-kicker">Team Contributions</p>
            <ul className="contributors">
              <li>
                <strong>Mbah Mbanwei</strong>
                <span>Coordinated team cost strategy and communication.</span>
              </li>
              <li>
                <strong>William Kimbrell</strong>
                <span>Contributed the WBS, schedule, and milestones.</span>
              </li>
              <li>
                <strong>Nasimul Labib</strong>
                <span>Contributed the feature set and risk section.</span>
              </li>
              <li>
                <strong>Andrew Lusk</strong>
                <span>Contributed the introduction, goals, summary, and editing.</span>
              </li>
            </ul>
          </aside>
        </div>
      </header>

      <main>
        <section className="section intro-section">
          <SectionHeading
            eyebrow="Introduction"
            title="Purpose and product direction"
            copy="This project focuses on a clean, intuitive interface for project managers and basic users. It guides the user through each step, surfaces conflicts or errors, and improves visibility into progress, effort distribution, task management, and reporting-driven decisions."
          />

          <div className="stats-grid">
            {metrics.map((item) => (
              <article className="metric-card" key={item.objective}>
                <p>{item.objective}</p>
                <h3>{item.target}</h3>
                <span>{item.metric}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="scope">
          <SectionHeading
            eyebrow="System Functionalities"
            title="In-scope product modules"
            copy="The semester delivery centers on a practical management system with core records, planning, tracking, alerting, and export support."
          />

          <div className="module-grid">
            {modules.map((module) => (
              <article className="module-card" key={module.name}>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
              </article>
            ))}
          </div>

          <div className="out-of-scope">
            <h3>Out of Scope</h3>
            <ul>
              {outOfScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Deliverables"
            title="Planned outputs across the semester"
            copy="The plan moves from framing the concept to locking the plan and then delivering a working product."
          />

          <div className="deliverables">
            {deliverables.map((item, index) => (
              <article className="deliverable-card" key={item.title}>
                <span className="deliverable-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Work Breakdown Structure"
            title="How the work is divided"
            copy="The WBS below organizes the plan into five execution layers that map cleanly to the schedule and cost model."
          />

          <div className="wbs-grid">
            {wbs.map((item) => (
              <article className="wbs-card" key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="cost">
          <SectionHeading
            eyebrow="Cost Assessment"
            title="180 planned hours across a $19,440 budget"
            copy="Coding and testing dominate the budget, so cost control is driven primarily by staffing decisions, early validation, and reduced rework."
          />

          <div className="table-card">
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
                <tr className="table-total">
                  <td>Total</td>
                  <td>{totalHours}</td>
                  <td>{formatCurrency(totalCost)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="cost-bars">
            {costRows.map((row) => {
              const width = (row.cost / totalCost) * 100;

              return (
                <div className="cost-bar-row" key={row.task}>
                  <div className="cost-bar-labels">
                    <span>{row.task}</span>
                    <strong>{formatCurrency(row.cost)}</strong>
                  </div>
                  <div className="cost-bar-track">
                    <div className="cost-bar-fill" style={{ width: `${width}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section strategy-section">
          <SectionHeading
            eyebrow="Cost Control Strategy"
            title="Three levers for keeping the budget on track"
            copy="The plan reduces fixed costs, tightens management overhead, and protects the largest cost area: people."
          />

          <div className="strategy-grid">
            <article className="strategy-card">
              <h3>Facilities Costs</h3>
              <ul>
                {facilityStrategies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="strategy-card">
              <h3>Project Management Costs</h3>
              <ul>
                {managementStrategies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="strategy-card">
              <h3>People Costs</h3>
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
            title="A phased 11-week delivery schedule"
            copy="The schedule moves from requirements to final delivery with testing and documentation positioned late enough for meaningful validation but early enough to leave a correction buffer."
          />

          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Task</th>
                  <th>Duration</th>
                  <th>Dependencies</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.phase}>
                    <td>{row.phase}</td>
                    <td>{row.task}</td>
                    <td>{row.duration}</td>
                    <td>{row.dependencies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="timeline">
            {schedule.map((item) => (
              <article className="timeline-step" key={item.phase}>
                <span>{item.duration}</span>
                <h3>{item.phase}</h3>
                <p>{item.task}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section milestone-section">
          <SectionHeading
            eyebrow="Milestones"
            title="Decision points that define progress"
            copy="These four checkpoints make the plan easy to monitor without overwhelming the team with reporting overhead."
          />

          <div className="milestone-list">
            {milestones.map((milestone, index) => (
              <article className="milestone-card" key={milestone}>
                <span>{index + 1}</span>
                <p>{milestone}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeading
            eyebrow="Communication Plan"
            title="Simple, frequent coordination"
            copy="The team uses lightweight messaging for quick updates, daily collaboration during active work, and a standing weekly meeting rhythm."
          />

          <div className="communication-grid">
            {communication.map((item) => (
              <article className="communication-card" key={item.tool}>
                <h3>{item.tool}</h3>
                <p>{item.purpose}</p>
                <strong>{item.frequency}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="risks">
          <SectionHeading
            eyebrow="Risk Assessment"
            title="Top risks, assumptions, and operating constraints"
            copy="The major risks are team execution, technical friction, underestimation of effort, and late-stage quality problems."
          />

          <div className="risk-grid">
            {risks.map((risk) => (
              <article className="risk-card" key={risk.id}>
                <div className="risk-topline">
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

          <div className="assumptions-card">
            <h3>Assumptions</h3>
            <ul>
              {assumptions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section closing-section">
          <SectionHeading
            eyebrow="Summary"
            title="A plan built for visibility, accountability, and delivery"
            copy="This comprehensive plan connects goals, features, costs, milestones, communication, and risk controls into one project view. It is designed to keep the team aligned and produce a working Project Management System by the final deadline."
          />

          <div className="reference-card">
            <span>Reference</span>
            <p>Tsui, Frank. <em>Managing Systems and IT Projects.</em> Jones & Bartlett Learning, 2010.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

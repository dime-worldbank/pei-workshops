/* EIP (KSEIP-II) Phase 1 workshop: agenda content and links.
   Edit this file to change times, sessions, or to add links to slides, materials and checklists. */

const DAYS = [
  { n: 1, date: "Monday 7 December", short: "Mon 7 Dec",
    theme: "Setting the context for a shared learning partnership, grounded in evidence, and agreeing what Phase 1 can answer",
    rows: [
      { time: "08:30-09:00", title: "Registration and arrival", pause: true },
      { num: 1, time: "09:00-09:20", title: "Welcome, introductions and workshop roadmap", content: "Opening remarks. Participant introductions. Review of workshop's objectives and structure.", who: "WB Task Team", out: "Shared expectations and confirmation of workshop outputs" },
      { num: 2, time: "09:20-09:40", title: "Introductory presentation", content: "Opening remarks from the Government of Kenya. Basics of the EIP under KSEIP-II (objective, components, timelines).", who: "Dr. Lynett", out: "Shared understanding of the importance of the evaluation agenda and why it matters for the EIP under KSEIP-II", nodeck: true },
      { num: 3, time: "09:40-10:25", title: "LEADS: using data, research and tools to learn, adapt and scale", content: "LEADS approach, and how DECDI has worked on similar engagements. Wider economic-inclusion and graduation evidence, focused on implications for implementation.", who: "WB DECDI", out: "Shared principles for an adaptive, decision-oriented learning collaboration" },
      { time: "10:25-10:40", title: "Health break", pause: true },
      { num: 4, time: "10:40-12:10", title: "The MEL of the EIP under KSEIP-II: results framework and MEL plan", content: "Presentation of the validated MEL framework, focused on the results framework and the MEL plan, with a concise summary of agreements and outstanding issues from the validation workshop.", who: "DSD, NDMA and/or NSSF", out: "Common understanding of the validated MEL framework, the implementation context and agency priorities" },
      { time: "12:10-13:10", title: "Lunch", pause: true },
      { num: 5, time: "13:10-14:40", title: "What has the EIP under KSEIP-I taught us? Lessons from previous impact evaluations and operational research", content: "Lessons from the evidence on the EIP under KSEIP-I: what was studied, what was learned, how evidence was used and what remains unanswered.", who: "WB Task Team", out: "Feedback to validate evidence brief, and a short list of lessons from the EIP under KSEIP-I that should shape Phase 1 questions, with open issues needing further investigation" },
      { time: "14:40-15:00", title: "Health break", pause: true },
      { num: 6, time: "15:00-16:00", title: "Measuring implementation quality for economic inclusion programs", content: "PEI's common measurement framework on implementation quality, results from other economic inclusion programs, and differences between program delivery and participant-reported experience.", who: "WB DECDI", out: "Prioritized menu of implementation-quality dimensions relevant to the EIP under KSEIP-II" }
    ] },
  { n: 2, date: "Tuesday 8 December", short: "Tue 8 Dec",
    theme: "Understanding how to measure implementation quality and setting our learning priorities",
    rows: [
      { time: "09:00-09:15", title: "Recap and preview", content: "Day 1 learning", who: "Participant rapporteurs", recap: true },
      { num: 7, time: "09:15-10:45", title: "The two-phase approach: what Phase 1 can and cannot answer", content: "Overview of 2-phase approach. Objectives and research questions of the process evaluation.", who: "WB DECDI", out: "Shared understanding of the Phase 1 purpose and boundaries, and how this phase will inform and connect with the MEL Framework and the Phase 2 impact evaluation" },
      { time: "10:45-11:00", title: "Health break", pause: true },
      { num: 8, time: "11:00-12:30", title: "MEL systems and data landscape: what exists today", content: "Government teams present available systems (ESR, CDMIS, HSNP MIS and NSSF Haba Haba MIS) including dashboards, datasets, key indicators, frequency, unit of observation, access constraints and planned upgrades, linked to the MEL framework.", who: "DSD, NDMA and/or NSSF", out: "Shared inventory of relevant systems, data, tools and ongoing activities, and a first view of where the MEL system can be used or strengthened for Phase 1" },
      { time: "12:30-13:30", title: "Lunch", pause: true },
      { time: "13:30-14:30", title: "MEL implementation readiness: what it will take to operationalize the MEL framework", content: "Continuation of Session 8. Building on the systems inventory, discussion of what it will take to put the MEL framework into practice.", who: "DSD, NDMA and/or NSSF", out: "Shared view of what it will take to operationalize the MEL framework, and the main gaps to address" },
      { num: 9, time: "14:30-16:00", title: "Applied exercise: Phase 1 questions. What do we want to learn?", content: "Parallel facilitated groups for DSD, NDMA, NSSF and, if useful, a cross-cutting partner group. Groups first reflect on what they want to learn from the EIP under KSEIP-II to complement what was learned from the EIP under KSEIP-I.", who: "Groups", out: "Initial list of learning priorities, a gap analysis of what the process evaluation should answer beyond routine monitoring, and agency-specific priority-question matrices", kind: "Group work" }
    ] },
  { n: 3, date: "Wednesday 9 December", short: "Wed 9 Dec",
    theme: "Matching learning priorities with measures and data sources",
    rows: [
      { time: "09:00-09:15", title: "Recap and preview", content: "Day 2 learning", who: "Participant rapporteurs", recap: true },
      { num: 10, time: "09:15-10:45", title: "Applied exercise: Data sources and methods for the key evaluation questions", content: "Return to the Phase 1 questions agreed on Day 2 and, using a standard matrix, map for each question: measure, source, owner, frequency, population and geography, availability, access, quality risk, gap.", who: "Groups", out: "Initial Phase 1 data map and list of data-access and evidence-review actions", kind: "Group work" },
      { time: "10:45-11:00", title: "Health break", pause: true },
      { num: 11, time: "11:00-12:30", title: "Plenary: Matching Phase 1 questions with data and methods", content: "Groups present their Phase 1 questions from Day 2 alongside the data map from the morning session. The room then compares across groups and agrees a common set of Phase 1 questions, with the data and methods to answer each one.", who: "Room discussion", out: "Agreed way forward for the whole project and for each agency: a shortlist of key evaluation questions, the data sources and methods to answer them, and the main open issues to carry into the workplan", kind: "Plenary" },
      { time: "12:30-13:30", title: "Lunch", pause: true },
      { num: 12, time: "13:30-14:30", title: "Data visualization and dashboards for MEL", content: "Focused demonstration of visualization principles and practical tools agencies can use to build or specify dashboards (source-system links, indicator definitions, refresh cycles, filters, alerts, access controls, low-code options).", who: "WB DECDI", out: "Shared understanding of feasible dashboard options" },
      { num: 13, time: "14:30-16:00", title: "Applied exercise: Data analysis, visualization and dashboards", content: "Facilitated groups produce results, and sketch a dashboard or wireframe for a priority management use case.", who: "Groups", out: "Draft dashboard specifications and wireframes", kind: "Group work" }
    ] },
  { n: 4, date: "Thursday 10 December", short: "Thu 10 Dec",
    theme: "Finalizing the Phase 1 workplan",
    rows: [
      { time: "09:00-09:15", title: "Recap and preview", content: "Day 3 learning", who: "Participant rapporteurs", recap: true },
      { num: 14, time: "09:15-09:30", title: "Data collection principles", content: "Data collection procedures and best practices, data sharing agreements, ethical considerations.", who: "WB DECDI", out: "Familiarity with the data collection procedures" },
      { num: 15, time: "09:30-10:30", title: "Plenary: Partner complementarity, roles and responsibilities", content: "Rapid whole-group mapping of relevant ongoing or proposed support, responsibilities, overlaps, gaps and coordination points, with government agencies framing the priorities and partners clarifying their contributions.", who: "Room discussion", out: "Complementarity map and preliminary division of labor", kind: "Plenary" },
      { time: "10:30-10:45", title: "Health break", pause: true },
      { num: 16, time: "10:45-12:30", title: "Plenary: Phase 1 workplan, timeline and responsibilities", content: "Facilitated work planning using the agreed questions, data-collection workflows and analysis products. Map program milestones, research tasks, instrument preparation, data access, procurement, collection rounds, analysis, review meetings and outputs. Assign an owner and deadline to every task.", who: "Room discussion", out: "Draft Phase 1 workplan, milestone calendar and responsibility matrix", kind: "Plenary" },
      { time: "12:30-13:30", title: "Lunch", pause: true },
      { num: 17, time: "13:30-14:45", title: "Agreement on next steps and closing", content: "Whole-group review of the workplan; confirmation of responsibilities, deadlines, Technical Working Group cadence and concept-note drafting actions; closing remarks.", who: "Government and World Bank", out: "Agreed commitments, owners, deadlines and follow-up process" },
      { time: "14:45-15:00", title: "Health break", pause: true },
      { time: "15:00-16:00", title: "Agreement on next steps continued, and closing", content: "Final confirmation of commitments and closing remarks.", who: "Government and World Bank" }
    ] }
];

/* Links to add when available. Keys are session numbers, e.g. SLIDES[3] = "https://...". */
const SLIDES = {
  3: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQAEWFJRucHQTLKOHkksItwOAd8xz2qx5gR1NkI1z9loqaE?e=FoOaQE",
  5: "https://worldbankgroup-my.sharepoint.com/:p:/r/personal/iarevalosanchez_worldbank_org/Documents/Documents/0%20KENYA%20KSEIP/KSEIP%202/EIP2/MEL%20EIP2/Evaluation%20%26%20Learning%20Agenda/Workshop%2026%2012%207-10/Workshop_S5%20Evidence%20brief%20validation.pptx?d=w76561f0decf94e1f8e1a183668c659dd&csf=1&web=1&e=9RCkrE",
  6: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQCSs8x6JjSfSZhr465h7xMrASafwgdUsJeAd6g4PSz1W3w?e=eclT3w",
  7: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQBgodnWXV5UT6K9a9h8kSdrAVXztvz6HpeIl2uhZ7TA9QI?e=gHBzS1",
  9: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQBfw2ifuZeBSqEDZxhSGCpLAZLryytOuMYnzIV7Ew8SwCI?e=TBJdWk",
  10: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQADz7WvkGwdQ4rqoTEqXq2hAeGU4Vm8dY3SuriaWpYsfoE?e=abgWn2",
  11: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQA4-MMcnbATQImoPiEmxSlnAbqbYBdrCqXZ-znQ3l9QAG4?e=VxdKOK",
  12: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQDruKkNqOgOSbAuVtBYNjHFAcYMAVL55HsNbvUJwbdYKrg?e=Na7P9z",
  13: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQBTqHiOX_8zRbEIbAfFDUCLAfj3Avx9JbWzkRBMtzS8O_k?e=PjLWqf",
  15: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQCW5AkJKNmfRah_yTmlu1KoAYfT0DzOzCMK81ZOqaWMBsQ?e=JRQonk",
  16: "https://worldbankgroup-my.sharepoint.com/:p:/g/personal/blerva_worldbankgroup_org/IQBaYbb2gsAOSK5NMETDkQIdAeHuIvXfqtmKcNAZ8xuoXHY?e=1jTeqc"
};
const MATERIALS = {};
/* End-of-day checklists, keyed by day number. Each one is printed and handed out at the start of the next day. */
const CHECKLIST_DOC = "https://worldbankgroup-my.sharepoint.com/:w:/g/personal/blerva_worldbankgroup_org/IQBrGXL0SfQCSYbNEHadqLDMAXXimMk2EFqdby4-ypxH1Wc?e=i8DKYw";
const CHECKLISTS = { 1: CHECKLIST_DOC, 2: CHECKLIST_DOC, 3: CHECKLIST_DOC, 4: CHECKLIST_DOC };
/* Checklist items shown on each day's page, keyed by day number.
   A day with no entry here falls back to its session outputs. */
const CHECK_ITEMS = {
  1: [
    "Workshop outputs confirmed.",
    "Validated MEL framework presented, with each agency's priorities written down.",
    "Short list of lessons from the EIP under KSEIP-I agreed.",
    "Implementation-quality dimensions relevant to the EIP under KSEIP-II prioritized."
  ],
  2: [
    "Phase 1 purpose, boundaries and timeline clear, including how Phase 1 links to the MEL framework and Phase 2. First list of possible Phase 1 questions explored.",
    "Inventory of ESR, CD-MIS, HSNP MIS and NSSF Haba Haba MIS completed: what data each holds, how often it is updated, who owns it, and how it can be accessed.",
    "Location codes (county down to village) and household codes compared across systems, and the need for one common coding system agreed.",
    "Holder of the beneficiary contact information identified, including what the payment service provider keeps.",
    "Learning priorities listed for each agency, with a first view of what the process evaluation should answer beyond routine monitoring.",
    "Priority question list drafted by each agency."
  ],
  3: [
    "Phase 1 data map drafted for each priority question: measure, source, owner, frequency, coverage, access and quality risks.",
    "Gaps in current data collection forms noted, with a list of fields to propose.",
    "Data access needs listed for each source.",
    "Shortlist of key Phase 1 questions agreed across agencies, with the data sources and methods to answer each one.",
    "Main open issues to carry into the workplan listed.",
    "Dashboard options that agencies can realistically build or specify reviewed.",
    "Draft dashboard specification and wireframe prepared for a list of priority questions."
  ],
  4: [
    "Data collection principles, ethics and data protection reviewed.",
    "Data sharing agreement scoped: what it covers, which parties sign (including the payment service provider), and who signs for each.",
    "Regular access to raw data from each agency and the payment service provider agreed.",
    "Common coding system for locations and households agreed, with the agency responsible for maintaining it.",
    "Payment service provider's role in maintaining the beneficiary contact database agreed.",
    "Complementarity map and preliminary division of labor among partners agreed.",
    { text: "Focal person named for each of these:", sub: [
      "feedback on data quality, and fixing issues",
      "agreeing and adding new fields in data collection forms",
      "notifying when field staff change and need retraining",
      "notifying serious implementation problems (for example payment failures) and data security breaches"
    ] },
    "Draft Phase 1 workplan agreed, with the learning agenda timeline, milestones, owners and deadlines.",
    "Technical Working Group meetings set (monthly or every two months), with implementation and data collection updates as standing items.",
    "Next steps, owners and deadlines confirmed, including drafting the concept note."
  ]
};

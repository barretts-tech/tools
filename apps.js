// One place for every tool's link. BASE is the D-Tools Automation web app (the CO App deployment's /exec URL).
const BASE = 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbzwr0DAmDgY1g8DnQ7boXzZdjy55ERgkmYiXBgnWWnAwDYGz8fBs5gKRg-xZPMpqShLsQ/exec';
// Each app: name (full), short (Home Screen label), group (section on the tools page), url, blurb.
// restricted: true = hidden unless the Launcher tab's Access column lets the signed-in person see it
// (the tile never shows from the built-in fallback). The app itself must also check access server-side.
// Its launcher lives in a folder with the same key, e.g. time/index.html.
// Apps hosted here (url starting with /) have the app itself in that folder instead of a launcher.
const APPS = {
  time: { group: 'Projects', name: 'Professional Service Time', short: 'Time Tracker', url: '/time/', blurb: 'Track design, PM and SIM time on projects and opportunities.' },
  co:   { group: 'Projects', name: 'Change Order Request', short: 'Change Orders', url: '/co/', blurb: 'Request, revise, approve or decline a change order.' },
  tasks: { group: 'Projects', name: 'Task Tracker', short: 'Tasks', url: '/tasks/', restricted: true, blurb: 'Team tasks by project, department and owner, with a board, list and Slack updates.' },
  punch: { group: 'Projects', name: 'Punch List', short: 'Punch List', url: '/punch/', blurb: 'Add punch list items as ProVision tickets and see open items.' },
  finder: { group: 'Projects', name: 'D-Tools Product Finder', short: 'Products', url: '/finder/', blurb: 'Find projects and quotes that use a brand or product.' },
  intake: { group: 'Projects', name: 'Project Intake', short: 'Intake', url: '/intake/', blurb: 'Send an opportunity or project to presale review, proposal, ordering or a payment request.' },
  service: { group: 'Service', name: 'Service Request', short: 'Service', url: '/service/', blurb: 'Create a ProVision service ticket for Advanced Support.' },
  labels: { group: 'Projects', name: 'Project Staging Labels', short: 'Staging', url: '/labels/', blurb: 'Pick lists, pack slips and staging labels for a project\'s ready-to-order items.' },
  rooms: { group: 'Projects', name: 'Room List Builder', short: 'Room List', url: '/rooms/', blurb: 'Pull a project\'s rooms from D-Tools into a Room List sheet in the client folder.' },
  plan: { group: 'Projects', name: 'Project Planning', short: 'Planning', url: '/plan/', blurb: 'Key dates, phase blocks and events for each project, built from D-Tools hours.' },
  lutron: { group: 'Projects', name: 'Lumaris and Rania Tape Calculator', short: 'Tape Calc', url: '/lutron/', blurb: 'Check Lutron Lumaris and Rania tape light runs, wire and power interface load.' },
  tapewire: { group: 'Lighting', name: 'Tape Light Wiring Calculator', short: 'Tape Wiring', url: '/tapewire/', blurb: 'Size wire for two-wire tape light runs from the tape models sheet.' },
  commute: { group: 'HR', name: 'Commute Review', short: 'Commute', url: '/commute/', restricted: true, blurb: 'Nightly QuickBooks Time commute deductions: flagged days, re-runs, commute minutes and Preview/Live.' },
  timeoff: { group: 'HR', name: 'Time Off', short: 'Time Off', url: '/timeoff/', blurb: 'Request PTO and other time off, see your balance, and approve requests for your team.' },
  feedback: { group: 'Admin', name: 'Feedback Log', short: 'Feedback', url: 'https://docs.google.com/spreadsheets/d/1Nq0mLuZJkyPJZvXEhkqYkqg7ZhIE5wLMQ7Xa6WemTJs/edit#gid=292216408', restricted: true, blurb: 'Everything sent with the Feedback button: who, which app, what, and its status.' },
};

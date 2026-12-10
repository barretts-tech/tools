// Moved to https://barrettsapps.tech (Dec 9, 2026). This frozen GitHub Pages copy only forwards old Home Screen icons there.
// One place for every tool's link. BASE is the D-Tools Automation web app (the CO App deployment's /exec URL).
const BASE = 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbzwr0DAmDgY1g8DnQ7boXzZdjy55ERgkmYiXBgnWWnAwDYGz8fBs5gKRg-xZPMpqShLsQ/exec';
// Each app: name (full), short (Home Screen label), group (section on the tools page), url, blurb.
// Its launcher lives in a folder with the same key, e.g. time/index.html.
const APPS = {
  time: { group: 'Projects', name: 'Professional Service Time', short: 'Time Tracker', url: 'https://barrettsapps.tech/time/', blurb: 'Track design, PM and SIM time on projects and opportunities.' },
  co:   { group: 'Projects', name: 'Change Order Request', short: 'Change Orders', url: 'https://barrettsapps.tech/co/', blurb: 'Request, revise, approve or decline a change order.' },
  punch: { group: 'Projects', name: 'Punch List', short: 'Punch List', url: 'https://barrettsapps.tech/punch/', blurb: 'Add punch list items as ProVision tickets and see open items.' },
  finder: { group: 'Projects', name: 'D-Tools Product Finder', short: 'Products', url: 'https://barrettsapps.tech/finder/', blurb: 'Find projects and quotes that use a brand or product.' },
  timeoff: { group: 'HR', name: 'Time Off', short: 'Time Off', url: 'https://barrettsapps.tech/timeoff/', blurb: 'Request PTO and other time off, see your balance, and approve requests for your team.' },
};

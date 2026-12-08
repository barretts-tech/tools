// One place for every tool's link. BASE is the D-Tools Automation web app (the CO App deployment's /exec URL).
const BASE = 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbzwr0DAmDgY1g8DnQ7boXzZdjy55ERgkmYiXBgnWWnAwDYGz8fBs5gKRg-xZPMpqShLsQ/exec';
// Each app: name (full), short (Home Screen label), group (section on the tools page), url, blurb.
// Its launcher lives in a folder with the same key, e.g. time/index.html.
const APPS = {
  time: { group: 'Projects', name: 'Professional Service Time', short: 'Time Tracker', url: BASE + '?app=time', blurb: 'Track design, PM and SIM time on projects and opportunities.' },
  co:   { group: 'Projects', name: 'Change Order Request', short: 'Change Orders', url: BASE + '?app=co', blurb: 'Request, revise, approve or decline a change order.' },
};

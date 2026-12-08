// One place for every tool's link. BASE is the D-Tools Automation web app (the CO App deployment's /exec URL).
const BASE = 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbzwr0DAmDgY1g8DnQ7boXzZdjy55ERgkmYiXBgnWWnAwDYGz8fBs5gKRg-xZPMpqShLsQ/exec';
const APPS = {
  time: { name: 'Professional Service Time', short: 'Time Tracker', url: BASE + '?app=time', blurb: 'Track design, PM and SIM time on projects and opportunities.' },
  co:   { name: 'Change Order Request', short: 'Change Orders', url: BASE + '?app=co', blurb: 'Request, revise, approve or decline a change order.' },
};

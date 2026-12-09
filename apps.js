// One place for every tool's link. BASE is the D-Tools Automation web app (the CO App deployment's /exec URL).
const BASE = 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbzwr0DAmDgY1g8DnQ7boXzZdjy55ERgkmYiXBgnWWnAwDYGz8fBs5gKRg-xZPMpqShLsQ/exec';
// Each app: name (full), short (Home Screen label), group (section on the tools page), url, blurb.
// Its launcher lives in a folder with the same key, e.g. time/index.html.
// Apps hosted here (url starting with /) have the app itself in that folder instead of a launcher.
const APPS = {
  time: { group: 'Projects', name: 'Professional Service Time', short: 'Time Tracker', url: BASE + '?app=time', blurb: 'Track design, PM and SIM time on projects and opportunities.' },
  co:   { group: 'Projects', name: 'Change Order Request', short: 'Change Orders', url: BASE + '?app=co', blurb: 'Request, revise, approve or decline a change order.' },
  punch: { group: 'Projects', name: 'Punch List', short: 'Punch List', url: 'https://script.google.com/macros/s/AKfycbwyAs2TMVjU9-Uh9HWgoXglu1pz2yUQryuNTkQ9d2t7odsQQMa0iWFyEsCk0nlQnTlP/exec', blurb: 'Add punch list items as ProVision tickets and see open items.' },
  finder: { group: 'Projects', name: 'D-Tools Product Finder', short: 'Products', url: 'https://script.google.com/a/macros/barrettshometheater.com/s/AKfycbwXnxPSKksRJMBr9-W0XaH-aQu34W5Sr9bXvoiYj7Yu4iFsqZswVUYkOiIrQT19HeF-4w/exec', blurb: 'Find projects and quotes that use a brand or product.' },
  intake: { group: 'Projects', name: 'Project Intake', short: 'Intake', url: '/intake/', blurb: 'Send an opportunity or project to presale review, proposal, ordering or a payment request.' },
  service: { group: 'Service', name: 'Service Request', short: 'Service', url: '/service/', blurb: 'Create a ProVision service ticket for Advanced Support.' },
  timeoff: { group: 'HR', name: 'Time Off', short: 'Time Off', url: 'https://script.google.com/a/barrettshometheater.com/macros/s/AKfycbxh3lv1tzj0lAF3ZSomRqxjUX7Z-GiI9-RULwxBuU0CfO0DDpbSbylD6ArTKWAOQuzZ/exec', blurb: 'Request PTO and other time off, see your balance, and approve requests for your team.' },
};

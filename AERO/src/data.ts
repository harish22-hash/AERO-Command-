export const navItems = [
  { id:'overview', label:'Overview', group:'COMMAND', icon:'LayoutDashboard' },
  { id:'currentaffairs', label:'Current Affairs & Defence', group:'COMMAND', icon:'Newspaper' },
  { id:'afcat', label:'AFCAT Prep', group:'COMMAND', icon:'Target' },
  { id:'mocktests', label:'AFCAT Mock Tests', group:'COMMAND', icon:'ClipboardList' },
  { id:'ailab', label:'AI Study & Assignments', group:'LEARN', icon:'Bot' },
  { id:'aitools', label:'AI Learning Toolkit', group:'LEARN', icon:'Bot' },
  { id:'calculators', label:'Aerospace Calculators', group:'LEARN', icon:'Calculator' },
  { id:'academy', label:'Engineering Academy', group:'LEARN', icon:'GraduationCap' },
  { id:'skills', label:'Technical Skills', group:'LEARN', icon:'Wrench' },
  { id:'projects', label:'Project Lab', group:'BUILD', icon:'Workflow' },
  { id:'planner', label:'Study Planner', group:'BUILD', icon:'CalendarDays' },
  { id:'resources', label:'Free Resources', group:'LIBRARY', icon:'Library' },
  { id:'afsb', label:'AFSB Training', group:'LIBRARY', icon:'ShieldCheck' },
  { id:'notes', label:'Notes & Formulae', group:'LIBRARY', icon:'NotebookPen' },
  { id:'flashcards', label:'Flashcards', group:'LEARN', icon:'Layers' },
  { id:'formulas', label:'Formula Bank', group:'LEARN', icon:'Calculator' },
  { id:'focus', label:'Focus Timer', group:'BUILD', icon:'Timer' },
  { id:'analytics', label:'Performance Centre', group:'COMMAND', icon:'Activity' },
  { id:'dailybrief', label:'Daily Mission Brief', group:'COMMAND', icon:'CalendarClock' },
  { id:'revisionhq', label:'Revision HQ', group:'LEARN', icon:'BookMarked' },
  { id:'careerroadmap', label:'Career Roadmap', group:'BUILD', icon:'Route' },
  { id:'portfolio', label:'Engineering Portfolio', group:'BUILD', icon:'Trophy' },
];
export const afcatSubjects = [
 {name:'General Awareness',topics:['History','Geography','Indian Polity','Economy','General Science','Defence Awareness','Aviation & Space','Current Affairs']},
 {name:'Verbal Ability in English',topics:['Grammar Fundamentals','Tenses','Subject-Verb Agreement','Vocabulary','Synonyms & Antonyms','Idioms & Phrases','Error Detection','Comprehension']},
 {name:'Numerical Ability',topics:['Number Systems','Percentage','Ratio & Proportion','Average','Profit & Loss','Time & Work','Speed & Distance','Simple & Compound Interest','Geometry & Mensuration']},
 {name:'Reasoning & Military Aptitude',topics:['Analogy','Classification','Series','Coding & Decoding','Blood Relations','Direction Sense','Spatial Ability','Figure Completion']}
];
export const engineeringSubjects = ['Aerodynamics','Aircraft Structures','Aircraft Propulsion','Flight Mechanics','Aircraft Design','Aircraft Materials','Fluid Mechanics','Thermodynamics','Heat Transfer','Aircraft Systems','Avionics Fundamentals','Computational Fluid Dynamics','Engineering Mathematics','Aerospace Manufacturing','Composite Materials'];
export const skillPaths = ['Python','MATLAB / GNU Octave','AutoCAD','CATIA','SolidWorks','ANSYS','OpenFOAM','XFLR5','FreeCAD','Git & GitHub','Linux'];
export const initialProjects = [
 {title:'NACA 2412 airfoil analysis',area:'Aerodynamics',status:'Not started',progress:0,deadline:'',description:'Compare lift and drag trends using publicly available airfoil data and a suitable analysis tool.'},
 {title:'Python aircraft performance calculator',area:'Programming',status:'Not started',progress:0,deadline:'',description:'Build a documented calculator for standard atmosphere, lift, drag and basic performance estimates.'},
 {title:'Conceptual UAV design study',area:'Aircraft Design',status:'Not started',progress:0,deadline:'',description:'Develop a safe conceptual design with requirements, sizing estimates and trade-off analysis.'}
];
export const resources = [
 {title:'AFCAT official portal',category:'AFCAT',level:'Official',url:'https://afcat.cdac.in/',detail:'Official notifications, application information and examination updates.'},
 {title:'Indian Air Force',category:'Defence',level:'Official',url:'https://indianairforce.nic.in/',detail:'Official IAF organisation and career information.'},
 {title:'NPTEL',category:'Engineering',level:'Beginner–Advanced',url:'https://nptel.ac.in/',detail:'Free-to-learn engineering courses; certificates may have fees.'},
 {title:'SWAYAM',category:'Engineering',level:'Beginner–Advanced',url:'https://swayam.gov.in/',detail:'Indian online learning platform. Check course and certificate conditions.'},
 {title:'MIT OpenCourseWare',category:'Engineering',level:'Intermediate',url:'https://ocw.mit.edu/',detail:'Free lecture notes, assignments and course materials.'},
 {title:'NASA Aeronautics',category:'Aerospace',level:'All levels',url:'https://www.nasa.gov/aeronautics/',detail:'Aviation research, explainers and educational resources.'},
 {title:'NASA Beginner’s Guide to Aeronautics',category:'Aerospace',level:'Beginner',url:'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/',detail:'Accessible explanations of aerodynamics and flight.'},
 {title:'Python documentation',category:'Programming',level:'Beginner–Advanced',url:'https://docs.python.org/3/tutorial/',detail:'Official Python tutorial and reference.'},
 {title:'GNU Octave',category:'Software',level:'Beginner',url:'https://octave.org/',detail:'Free numerical computing environment similar to MATLAB.'},
 {title:'OpenFOAM documentation',category:'CFD',level:'Advanced',url:'https://www.openfoam.com/documentation/',detail:'Open-source computational fluid dynamics documentation.'},
 {title:'XFLR5',category:'Aerodynamics',level:'Intermediate',url:'https://www.xflr5.tech/xflr5.htm',detail:'Airfoil, wing and aircraft analysis software.'},
 {title:'FreeCAD',category:'CAD',level:'Beginner',url:'https://www.freecad.org/',detail:'Free and open-source parametric CAD software.'},
 {title:'DRDO',category:'Defence',level:'Official',url:'https://www.drdo.gov.in/',detail:'Official defence research organisation information and announcements.'},
 {title:'ISRO',category:'Aerospace',level:'Official',url:'https://www.isro.gov.in/',detail:'Official space programme, opportunities and updates.'},
 {title:'HAL',category:'Aerospace',level:'Official',url:'https://hal-india.co.in/',detail:'Official aerospace and defence company information.'}
];

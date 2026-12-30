import React, {useEffect, useState, type ReactNode, type PointerEvent} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useSpring, useMotionValue, useTransform, type Variants} from 'framer-motion';
import './index.css';

const navItems=['About','Experience','Skills','Education','Projects','Contact'];
const interests=['Agentic AI','Generative AI','Retrieval-Augmented Generation','MLOps','Healthcare AI'];
type Experience = {date: string; title: string; description: string};
type Category = 'health' | 'ml' | 'learn';
type Filter = 'all' | Category;
type Project = {category: Category; label: string; name: string; description: string; tech: string; icon: string; url?: string};
type RevealProps = {children: ReactNode; className?: string; as?: 'div' | 'article'};
const experience: Experience[]=[
 {date:'2026-Present',title:'ADP',description:'WorkForce Software’s Time and Attendance solution automates employee work hours, attendance tracking, overtime, and leave management. It helps organizations improve payroll accuracy, ensure labor compliance, and optimize workforce productivity.'},
 {date:'2024-2026',title:'GlobalLogic',description:'WorkForce Software’s Time and Attendance solution automates employee work hours, attendance tracking, overtime, and leave management. It helps organizations improve payroll accuracy, ensure labor compliance, and optimize workforce productivity.'},
 {date:'2020–2024',title:'Staff Engineer · Altimetrik',description:'Led mobile engineering for DBS digibank in India and Indonesia. Owned UPI Scan & Pay, fund transfers, NEFT, RTGS and remittance integrations, collaborating with NPCI and supporting production rollouts.'},
 {date:'2019–2020',title:'Senior Android Developer · IBM',description:'Developed enterprise banking features and secure payment API integrations.'},
 {date:'2012–2019',title:'Earlier Mobile Engineering',description:'VarNaA Studio, The Seven Tech Labs, Varaha Consulting Pvt Ltd, Dhanush InfoTech, ITWare India and EGlobal InfoTech. Developed Android, Cordova and Ionic applications for fintech and government clients.'}
];
const skills: [string, string][]=[
 ['Agentic AI & LLMs','LangChain,LangGraph,LangSmith,RAG,Agentic RAG,MCP,Transformers,Vector databases,Agent Memory,Tool Calling, LLM Evaluation,Embeddings'],
 ['Data Science & Machine Learning','Python,SQL,NumPy,Pandas,SciPy,Matplotlib, Seaborn, Plotly,scikit-learn, PyTorch, TensorFlow,XGBoost, LightGBM,Statistics, EDA, Feature Engineering,Model Evaluation, Deep Learning,Time Series Analysis,Recommender Systems, NLP, Computer Vision'],
 ['MLOps & Backend','FastAPI,Flask,Docker,MLflow,AWS SageMaker,ECS,ECR,CI/CD'],
 ['Full-Stack & Mobile','TypeScript,React,React Native,Android,Python,Java,FastAPIs,REST APIs']
];
const projects: Project[]=[
 {category:'health',label:'Project concept',name:'SajviMed AI',description:'Medical information assistant concept using evidence retrieval and source-grounded answers to drug information questions.',tech:'RAG · Python · LLMs',icon:'+',url:'https://iam-devarapalli.github.io/sajvimed-ai/'},
 {category:'health',label:'Project concept',name:'AI Evidence Review Copilot',description:'Evidence synthesis workflow that links generated claims to source passages and supports reviewer oversight.',tech:'Agentic AI · RAG · Evaluation',icon:'≋'},
 {category:'health',label:'Project concept',name:'Pharma SOP Assistant',description:'Document retrieval and question answering for pharmaceutical standard operating procedures.',tech:'Document AI · Retrieval',icon:'▤'},
 {category:'ml',label:'Case study',name:'Mobility Driver Churn',description:'Exploratory analysis and predictive modeling for driver retention.',tech:'Pandas · Classification · EDA',icon:'↗'},
 {category:'ml',label:'Case study',name:'Logistics ETA Prediction',description:'Analyzing delivery data and building time-to-delivery predictions.',tech:'Regression · Feature engineering',icon:'◷'},
 {category:'learn',label:'GitHub repository',name:'Python Complete Guide',description:'Python fundamentals, explanations and practical coding examples.',tech:'Python · Learning resources',icon:'{}',url:'https://github.com/iam-devarapalli/python-basics'},
 {category:'learn',label:'GitHub repository',name:'NumPy for Data Science',description:'A learning roadmap from arrays and broadcasting through linear algebra and ML from scratch.',tech:'Python · NumPy · Notebooks',icon:'∑',url:'https://github.com/iam-devarapalli/python-library-numpy'},
 {category:'learn',label:'GitHub repository',name:'Pandas for Data Science',description:'A learning roadmap from DataFrames and data manipulation through data cleaning, exploratory data analysis (EDA), and feature engineering.',tech:'Python · Learning resources',icon:'▦',url:'https://github.com/iam-devarapalli/python-library-pandas'},
 {
  category: 'learn',
  label: 'GitHub repository',
  name: 'Linear Regression for Machine Learning',
  description: 'A learning roadmap from regression fundamentals and cost functions through gradient descent, model evaluation, and implementation from scratch.',
  tech: 'Python · NumPy · Scikit-learn · Notebooks',
  icon: '↗',
  url: 'https://github.com/iam-devarapalli/linear-regression'
}
];
const github='https://github.com/iam-devarapalli';
const linkedin='https://www.linkedin.com/in/devarapalli-srinivas/';
const fade: Variants={hidden:{opacity:0,y:26},visible:{opacity:1,y:0,transition:{duration:.65,ease:[.22,.61,.36,1]}}};

function ExternalLink({href,children,className}: {href: string; children: ReactNode; className?: string}){return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>}
function Reveal({children,className,as='div'}: RevealProps){
 const Tag=motion[as];
 return <Tag className={className} variants={fade} initial="hidden" whileInView="visible" viewport={{once:true,amount:.12}}>{children}</Tag>;
}
function Section({id,eyebrow,title,children,className=''}: {id: string; eyebrow: string; title: string; children: ReactNode; className?: string}){return <section id={id} className={className}><Reveal><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></Reveal>{children}</section>}
function Header(){
 const [theme,setTheme]=useState<'light' | 'dark'>(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{return 'dark'}});
 const [menu,setMenu]=useState(false);
 const [active,setActive]=useState('');
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{}},[theme]);
 useEffect(()=>{if(!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{const match=entries.find(e=>e.isIntersecting);if(match)setActive(match.target.id)},{rootMargin:'-18% 0px -55% 0px'});
  document.querySelectorAll('main section').forEach(s=>observer.observe(s));
  return ()=>observer.disconnect();
 },[]);
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:130,damping:28});
 return <header><motion.div className="reading-progress" style={{scaleX:progress}}/><nav className="wrap"><a href="#home" className="brand"><span>SD</span> Srinivas Devarapalli<span className="accent">.</span></a><button id="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(v=>!v)}>Menu</button><div id="navlinks" className={menu?'open':''}>{navItems.map(item=><a key={item} href={'#'+item.toLowerCase()} className={active===item.toLowerCase()?'current':''} aria-current={active===item.toLowerCase()?'location':undefined} onClick={()=>setMenu(false)}>{item}</a>)}</div><button id="theme" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'} onClick={()=>setTheme(v=>v==='dark'?'light':'dark')}>{theme==='dark'?'☀':'☾'}</button></nav></header>
}
function RoleTicker(){
 const reduced=useReducedMotion();
 const [index,setIndex]=useState(0);
 useEffect(()=>{if(reduced)return;const timer=setInterval(()=>setIndex(i=>(i+1)%interests.length),2600);return ()=>clearInterval(timer)},[reduced]);
 return <div className="specialization" aria-label={'Specializations: '+interests.join(', ')}><span className="terminal-mark" aria-hidden="true">&gt;_</span><AnimatePresence mode="wait"><motion.span key={index} aria-hidden="true" initial={{opacity:0,y:10,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>{interests[index]}</motion.span></AnimatePresence><span className="caret" aria-hidden="true"/></div>;
}
function Architecture(){
 const reduced=useReducedMotion();
 const pointerX=useMotionValue(0);
 const pointerY=useMotionValue(0);
 const rotateY=useSpring(useTransform(pointerX,[-0.5,0.5],[-7,7]),{stiffness:160,damping:24});
 const rotateX=useSpring(useTransform(pointerY,[-0.5,0.5],[7,-7]),{stiffness:160,damping:24});
 function movePanel(event: PointerEvent<HTMLElement>){
   if(reduced || event.pointerType!=='mouse')return;
   const bounds=event.currentTarget.getBoundingClientRect();
   pointerX.set((event.clientX-bounds.left)/bounds.width-.5);
   pointerY.set((event.clientY-bounds.top)/bounds.height-.5);
 }
 function resetPanel(){pointerX.set(0);pointerY.set(0)}
 return <motion.aside onPointerMove={movePanel} onPointerLeave={resetPanel} style={{rotateX,rotateY,transformPerspective:1000}} className="hero-panel" initial={{opacity:0,scale:.93,x:30}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.9}} aria-label="Illustrative AI architecture">
   <div className="panel-top"><span className="signal"/> AI AGENT ARCHITECTURE <span className="mono">SD / AI</span></div>
   <div className="architecture"><div className="orbital-glow" aria-hidden="true"/><div className="orbit-ring orbit-ring-inner" aria-hidden="true"/><div className="orbit-ring orbit-ring-outer" aria-hidden="true"/>
   {['User & application','Agent orchestration'].map((name,i)=><React.Fragment key={name}><motion.div className={'node '+(i?'featured':'')} whileHover={{scale:1.03}}>{name}{i===1&&<span>LLMs · LangGraph</span>}</motion.div><div className="connector"/></React.Fragment>)}
   <div className="branches"><div className="node">Knowledge<span>RAG · Search</span></div><div className="node">Tools<span>APIs · MCP</span></div></div><div className="connector"/>
   <div className="node">Evaluation & deployment<span>Tracing · MLOps</span></div></div>
   <div className="panel-bottom"><span className="pulse-dot"/> From experiments to dependable systems</div>
   {!reduced&&<motion.div className="scan-line" aria-hidden="true" animate={{top:['-8%','108%']}} transition={{duration:5,repeat:Infinity,ease:'linear'}}/>}
 </motion.aside>
}
function Hero(){return <><section id="home" className="hero"><div className="hero-copy"><p className="eyebrow">AI ENGINEERING · HYDERABAD, INDIA</p><h1><motion.span className="hero-first" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>Hi, I'm Srinivas</motion.span><br/><motion.span className="hero-name" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.16}}>Devarapalli.</motion.span></h1><p className="role">AI Engineer & Mobile Architect</p><RoleTicker/><p className="lead">Building intelligent, reliable applications at the intersection of agentic AI, healthcare and software engineering.</p><div className="actions"><a className="primary" href="#projects">Explore my work</a><ExternalLink className="secondary" href={github}>GitHub profile</ExternalLink></div></div><Architecture/></section><Reveal className="stats">{[['14+','Years in IT'],['3+','Years in AI / ML'],['1,505','Coding problems solved'], ['15', 'Build AI use cases']].map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span></div>)}</Reveal></>}
function Projects(){
 const [filter,setFilter]=useState<Filter>('all');
 const options: [Filter, string][]=[['all','All'],['health','Healthcare AI'],['ml','Machine learning'],['learn','Learning resources']];
 return <Section id="projects" eyebrow="PORTFOLIO" title="Selected Projects & Learning"><div className="filters" role="group" aria-label="Filter projects">{options.map(([value,label])=><button key={value} className={'filter '+(filter===value?'active':'')} aria-pressed={filter===value} onClick={()=>setFilter(value)}>{filter===value&&<motion.span layoutId="activeFilter" className="filter-highlight" transition={{type:'spring',stiffness:400,damping:32}}/>}<span className="filter-label">{label}</span></button>)}</div><motion.div layout className="grid projects"><AnimatePresence mode="popLayout">{projects.filter(p=>filter==='all'||p.category===filter).map(p=><motion.article layout key={p.name} initial={{opacity:0,scale:.96,y:14}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.94}} transition={{duration:.3}} whileHover={{y:-6}}><div className="project-icon" aria-hidden="true">{p.icon}</div><span className="tag">{p.label}</span><h3>{p.name}</h3><p>{p.description}</p><span className="tech">{p.tech}</span>{p.url&&<ExternalLink href={p.url}>View repository</ExternalLink>}</motion.article>)}</AnimatePresence></motion.div></Section>;
}
function App(){return <MotionConfig reducedMotion="user"><Header/><main className="wrap"><Hero/><Section id="about" eyebrow="PROFILE" title="Engineering with purpose."><Reveal className="about-grid"><p className="lead">I bring 14+ years of software engineering experience, including mobile architecture and digital banking, together with hands-on AI and machine learning. My focus is on building agentic systems, retrieval-augmented applications and reliable production workflows.</p><div className="aside-note"><h3>Research interests</h3><p>AI/ML, Agents, Agentic AI, Healthcare AI, AI safety, medical robotics, robot learning and Quantum Computing.</p></div></Reveal></Section><Section id="experience" eyebrow="CAREER" title="Professional Experience"><div className="timeline">{experience.map(e=><Reveal as="article" key={e.title}><div className="tag">{e.date}</div><h3>{e.title}</h3><p>{e.description}</p></Reveal>)}</div></Section>
<Section id="skills" eyebrow="TECHNICAL TOOLKIT" title="Skills & Technologies"><div className="grid skills">{skills.map(([name,list])=><Reveal as="article" key={name}><h3>{name}</h3><div className="skill-tags">{list.split(',').map(item=><span key={item}>{item}</span>)}</div></Reveal>)}</div></Section>
<Section id="education" eyebrow="CONTINUOUS LEARNING" title="Education">
  <div style={{ display: 'grid', gap: 20 }}>
    <Reveal className="education">
      <div className="edu-mark">MS</div>
      <div>
        <h3>Master's Program in Data Science & Machine Learning</h3>
        <p>Scaler Neovarsity · Woolf University | 2024–2026</p>
        <p>Machine Learning, Deep Learning, Statistics, Data Engineering and Applied AI.</p>
      </div>
    </Reveal>

    <Reveal className="education">
      <div className="edu-mark">ME</div>
      <div>
        <h3>Master of Engineering (M.E.) in Communication Systems</h3>
        <p>Vels University | 2009–2011</p>
        <p>Electronics and communication systems, with a focus on signal processing and wireless networks.</p>
      </div>
    </Reveal>
  </div>
</Section>
<Projects/><Section id="contact" eyebrow="CONTACT" title="Let's connect." className="contact"><Reveal><p>Interested in AI engineering, healthcare technology, and building intelligent products.</p><div className="actions"><ExternalLink className="primary" href={linkedin}>LinkedIn</ExternalLink><ExternalLink className="secondary" href={github}>GitHub</ExternalLink></div></Reveal></Section></main><footer className="wrap">© 2026 Srinivas Devarapalli <a href="#home">Back to top</a></footer></MotionConfig>}
const mount = document.getElementById('root');
if (!mount) throw new Error('Portfolio root element missing');
createRoot(mount).render(<App/>);

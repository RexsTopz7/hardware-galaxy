'use client';

import { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, Search, Cpu, Monitor, CircuitBoard, MemoryStick,
  HardDrive, Fan, Zap, Box, Menu, X, Sparkles, GraduationCap,
  GitCompareArrows, Orbit, ChevronRight, Layers3, Telescope
} from 'lucide-react';

type GPU = {
  name: string; maker: 'NVIDIA' | 'AMD' | 'Intel'; family: string;
  memory: string; architecture: string; power: string; segment: string;
  accent: string; tag: string;
};

const gpus: GPU[] = [
  {name:'GeForce RTX 5090',maker:'NVIDIA',family:'RTX 50 Series',memory:'32 GB GDDR7',architecture:'Blackwell',power:'575 W',segment:'Enthusiast',accent:'#a7f36b',tag:'Flagship'},
  {name:'GeForce RTX 5080',maker:'NVIDIA',family:'RTX 50 Series',memory:'16 GB GDDR7',architecture:'Blackwell',power:'360 W',segment:'High-end',accent:'#a7f36b',tag:'High-end'},
  {name:'GeForce RTX 5070 Ti',maker:'NVIDIA',family:'RTX 50 Series',memory:'16 GB GDDR7',architecture:'Blackwell',power:'300 W',segment:'High-end',accent:'#a7f36b',tag:'Popular'},
  {name:'GeForce RTX 4070 SUPER',maker:'NVIDIA',family:'RTX 40 Series',memory:'12 GB GDDR6X',architecture:'Ada Lovelace',power:'220 W',segment:'Upper-midrange',accent:'#a7f36b',tag:'Popular'},
  {name:'GeForce RTX 4060',maker:'NVIDIA',family:'RTX 40 Series',memory:'8 GB GDDR6',architecture:'Ada Lovelace',power:'115 W',segment:'Mainstream',accent:'#a7f36b',tag:'Mainstream'},
  {name:'Radeon RX 9070 XT',maker:'AMD',family:'RX 9000 Series',memory:'16 GB GDDR6',architecture:'RDNA 4',power:'304 W',segment:'High-end',accent:'#ff7777',tag:'New generation'},
  {name:'Radeon RX 7800 XT',maker:'AMD',family:'RX 7000 Series',memory:'16 GB GDDR6',architecture:'RDNA 3',power:'263 W',segment:'Upper-midrange',accent:'#ff7777',tag:'Popular'},
  {name:'Arc B580',maker:'Intel',family:'Arc B Series',memory:'12 GB GDDR6',architecture:'Xe2',power:'190 W',segment:'Mainstream',accent:'#70c5ff',tag:'Value pick'}
];

const categories = [
  {name:'Graphics cards',short:'GPU',desc:'The engine behind every frame.',icon:Monitor,detail:'Explore NVIDIA, AMD and Intel graphics.'},
  {name:'Processors',short:'CPU',desc:'The brain of your computer.',icon:Cpu,detail:'Understand cores, threads and clocks.'},
  {name:'Motherboards',short:'BOARD',desc:'Where every component connects.',icon:CircuitBoard,detail:'Explore chipsets and form factors.'},
  {name:'Memory',short:'RAM',desc:'Fast workspace for your system.',icon:MemoryStick,detail:'Learn DDR generations and timings.'},
  {name:'Storage',short:'SSD',desc:'Space for games, apps and files.',icon:HardDrive,detail:'Compare NVMe, SATA and HDD.'},
  {name:'Cooling',short:'THERMAL',desc:'Keep performance under control.',icon:Fan,detail:'Explore air and liquid cooling.'},
  {name:'Power supplies',short:'PSU',desc:'Reliable energy for your build.',icon:Zap,detail:'Understand wattage and efficiency.'},
  {name:'PC cases',short:'CHASSIS',desc:'The home of your hardware.',icon:Box,detail:'Explore sizes, airflow and layouts.'}
];

function GPUArtwork({accent='#a7f36b'}:{accent?:string}) {
  return <div className="gpu-scene" aria-label="Stylized graphics card concept artwork">
    <div className="scene-nebula"/><div className="scene-ring ring-one"/><div className="scene-ring ring-two"/>
    <div className="gpu-float" style={{'--gpu-accent':accent} as React.CSSProperties}>
      <div className="gpu-top-edge"/>
      <div className="gpu-body">
        <div className="gpu-logo">GEFORCE <b>RTX</b></div>
        <div className="gpu-fans"><div className="fan"><i/></div><div className="fan"><i/></div><div className="fan"><i/></div></div>
        <div className="gpu-lightline"/>
      </div>
      <div className="gpu-side-edge"><b>RTX</b><small>GALAXY EDITION</small></div>
      <div className="gpu-connectors"/>
    </div>
    <div className="scene-coordinate coord-a">HARDWARE / 001<br/><b>GRAPHICS PROCESSING</b></div>
    <div className="scene-coordinate coord-b">3D CONCEPT VISUAL<br/><b>GPU EXPLORER</b></div>
    <div className="scene-caption"><Orbit size={14}/> A NEW DIMENSION OF HARDWARE</div>
  </div>;
}

export default function Home() {
  const [query,setQuery] = useState('');
  const [maker,setMaker] = useState('All');
  const [selected,setSelected] = useState<GPU>(gpus[0]);
  const [menuOpen,setMenuOpen] = useState(false);
  const [showAll,setShowAll] = useState(false);
  const visible = useMemo(()=>gpus.filter(g=>(maker==='All'||g.maker===maker)&&g.name.toLowerCase().includes(query.toLowerCase())),[maker,query]);

  return <main>
    <nav className="navbar">
      <a className="wordmark" href="#top" aria-label="Hardware Galaxy home"><span className="logo-orbit"><Orbit size={22}/></span><span>HARDWARE <em>GALAXY</em><small>EXPLORE THE UNIVERSE</small></span></a>
      <div className={`nav-menu ${menuOpen?'is-open':''}`}>
        <a href="#components" onClick={()=>setMenuOpen(false)}>Components</a><a href="#gpu-lab" onClick={()=>setMenuOpen(false)}>GPU explorer</a><a href="#learn" onClick={()=>setMenuOpen(false)}>Learn</a><a href="#compare" onClick={()=>setMenuOpen(false)}>Compare</a>
      </div>
      <div className="nav-right"><a className="nav-search" href="#gpu-lab"><Search size={16}/><span>Search hardware</span></a><a className="nav-button" href="#components">Explore <ArrowRight size={15}/></a><button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></div>
    </nav>

    <section className="hero" id="top">
      <div className="starfield"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> YOUR PORTAL TO PC HARDWARE</div>
        <h1>ENTER THE<br/>WORLD OF <em>PC<br/>HARDWARE.</em></h1>
        <p>Explore the components that power your games. Discover how they work, inspect the details, and find the right hardware for your next build.</p>
        <div className="hero-actions"><a className="button-primary" href="#components">Explore the universe <ArrowRight size={17}/></a><a className="button-quiet" href="#learn"><GraduationCap size={17}/> Start learning</a></div>
        <div className="hero-footnote"><span><i/> 3D-FIRST EXPLORATION</span><span>MADE FOR CURIOUS MINDS</span></div>
      </div>
      <div className="hero-art"><GPUArtwork/><div className="hero-badge"><span>01 / FEATURED COMPONENT</span><b>GRAPHICS CARD</b><small>THE VISUAL ENGINE</small></div></div>
      <a className="scroll-cue" href="#components"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
      <div className="hero-side-index">H.G. / 2026</div>
    </section>

    <div className="signal-strip"><span>EXPLORE</span><b>✳</b><span>DISCOVER</span><b>✳</b><span>UNDERSTAND</span><b>✳</b><span>BUILD WITH CONFIDENCE</span></div>

    <section className="section components-section" id="components">
      <div className="section-heading"><div><div className="eyebrow">01 / THE COMPONENT UNIVERSE</div><h2>Eight worlds.<br/><em>Infinite possibilities.</em></h2></div><p>Every PC is built from a collection of remarkable parts. Choose a world to explore the hardware, its generations, and the ideas behind it.</p></div>
      <div className="component-grid">{categories.map((c,i)=>{const Icon=c.icon;return <a className={`component-card ${i===0?'component-featured':''}`} href={i===0?'#gpu-lab':'#learn'} key={c.name} style={{'--card-accent':['#a7f36b','#8dbdff','#c4a0ff','#f2a6ca','#78d9d0','#ffbd78','#f4df78','#aab9c8'][i]} as React.CSSProperties}>
        <div className="card-meta"><span>{String(i+1).padStart(2,'0')} / {c.short}</span><ArrowRight size={16}/></div><div className="component-symbol"><Icon size={32} strokeWidth={1.25}/></div><h3>{c.name}</h3><p>{c.desc}</p><small>{c.detail}</small>
      </a>})}</div>
    </section>

    <section className="gpu-section" id="gpu-lab">
      <div className="section gpu-inner">
        <div className="section-heading"><div><div className="eyebrow">02 / HARDWARE SPOTLIGHT</div><h2>Enter the <em>GPU lab.</em></h2></div><p>From entry-level graphics to enthusiast powerhouses, explore the hardware responsible for bringing virtual worlds to life.</p></div>
        <div className="gpu-feature">
          <div className="gpu-feature-visual"><div className="visual-label"><span>HARDWARE GALAXY / GPU</span><span className="live"><i/> SELECT A MODEL</span></div><GPUArtwork accent={selected.accent}/><div className="visual-bottom"><span>PRODUCT CONCEPT ART</span><span>REAL 3D VIEWER IS NEXT</span></div></div>
          <div className="gpu-feature-info"><div className="feature-top"><span className="eyebrow">SELECTED HARDWARE</span><span className="tag">{selected.tag}</span></div><h3>{selected.name}</h3><div className="gpu-family">{selected.maker} <span>/</span> {selected.family}</div>
            <div className="specs"><div><small>MEMORY</small><b>{selected.memory}</b></div><div><small>ARCHITECTURE</small><b>{selected.architecture}</b></div><div><small>SEGMENT</small><b>{selected.segment}</b></div><div><small>BOARD POWER</small><b>{selected.power}</b></div></div>
            <div className="explain-box"><Sparkles size={17}/><p><b>Make sense of the specs.</b><br/>Explore what memory, architecture and power mean — with clear explanations for beginners and deeper details for enthusiasts.</p></div>
            <a className="button-primary wide" href="#learn">Understand GPU technology <ArrowRight size={16}/></a>
          </div>
        </div>
        <div className="catalog-header"><div className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a graphics card..." aria-label="Search graphics cards"/></div><div className="maker-tabs">{['All','NVIDIA','AMD','Intel'].map(m=><button key={m} onClick={()=>setMaker(m)} className={maker===m?'active':''}>{m}</button>)}</div></div>
        <div className="gpu-catalog">{(showAll?visible:visible.slice(0,5)).map(g=><button className={`gpu-catalog-row ${selected.name===g.name?'chosen':''}`} key={g.name} onClick={()=>setSelected(g)}><span className="maker-indicator" style={{background:g.accent}}/><span className="catalog-name"><b>{g.name}</b><small>{g.maker} · {g.family}</small></span><span className="catalog-memory">{g.memory}</span><span className="catalog-segment">{g.segment}</span><ChevronRight size={17}/></button>)}</div>
        {visible.length===0&&<div className="no-results">No graphics cards found. Try another search.</div>}
        {visible.length>5&&<button className="show-more" onClick={()=>setShowAll(!showAll)}>{showAll?'Show fewer models':'Show all matching models'} <ArrowDown size={14}/></button>}
        <p className="data-note">Illustrative starter selection. Specifications and product variants should be verified against manufacturer documentation before publication.</p>
      </div>
    </section>

    <section className="section learning-section" id="learn">
      <div className="section-heading"><div><div className="eyebrow">03 / KNOWLEDGE ORBIT</div><h2>From specs to<br/><em>understanding.</em></h2></div><p>Hardware shouldn't feel complicated. Build your knowledge step by step, or dive straight into the technical details.</p></div>
      <div className="learning-grid">
        <article><span>01 / THE BASICS</span><div className="learn-icon"><Monitor size={23}/></div><h3>What does a GPU do?</h3><p>Learn how graphics processors render images, handle parallel workloads and shape your gaming experience.</p><a href="#gpu-lab">Explore the basics <ArrowRight size={15}/></a></article>
        <article><span>02 / MEMORY</span><div className="learn-icon"><Layers3 size={23}/></div><h3>Understanding VRAM.</h3><p>Discover how graphics memory stores textures, frames and the data your games need to display.</p><a href="#gpu-lab">Decode memory <ArrowRight size={15}/></a></article>
        <article><span>03 / PERFORMANCE</span><div className="learn-icon"><Telescope size={23}/></div><h3>What makes hardware fast?</h3><p>Explore architecture, bandwidth, clock speeds and why real-world performance is more than one number.</p><a href="#gpu-lab">Explore performance <ArrowRight size={15}/></a></article>
      </div>
    </section>

    <section className="compare-section" id="compare"><div className="compare-copy"><div className="eyebrow">04 / CHOOSE WITH CONFIDENCE</div><h2>Compare the details.<br/><em>Find your advantage.</em></h2><p>Put components side by side and understand the meaningful differences before choosing your next upgrade.</p><a className="button-primary" href="#gpu-lab">Explore hardware <ArrowRight size={16}/></a></div><div className="compare-art"><div className="compare-orbit"/><div className="compare-tile"><span>GEFORCE RTX 4060</span><b>VS</b><span>RADEON RX 7600</span></div><GitCompareArrows size={52}/><small>SPECIFICATIONS · FEATURES · PERFORMANCE</small></div></section>

    <footer className="footer"><a className="wordmark" href="#top"><span className="logo-orbit"><Orbit size={21}/></span><span>HARDWARE <em>GALAXY</em><small>EXPLORE THE UNIVERSE</small></span></a><span className="footer-tagline">Explore. Discover. Understand.</span><span className="copyright">© 2026 Hardware Galaxy · Educational project</span></footer>
  </main>;
}

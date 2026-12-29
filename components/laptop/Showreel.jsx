import React from 'react';

function Pulse(){
  const path='M0 155 L41 148 58 153 90 134 106 142 135 135 156 148 171 150 203 122 225 128 247 103 265 123 283 128 304 85 320 100 345 93 361 106 380 85 399 91 415 25 439 60 461 55 474 77 500 48 520 119 538 112 565 144 590 130 606 136 637 112 661 123 680 104 705 108 735 86 760 97 785 66 806 85 820 72 840 74';
  return <div className="demo pulse">
    <div className="demo-top">
      <strong><svg viewBox="0 0 36 36"><path d="M1 19h9l5-15 6 28 5-17 3 4h6" fill="none" stroke="currentColor" strokeWidth="3.8" strokeLinejoin="round"/></svg>DevPulse</strong>
      <span>Overview</span><span>Monitors</span><span>Incidents</span><i>RA</i>
    </div>
    <div className="pulse-page">
      <div className="pulse-heading">System overview <small><em/> All systems operational</small></div>
      <div className="stats">
        <div>Uptime <b>99.98<span>%</span></b></div>
        <div>Response time <b>124<span> ms</span></b></div>
        <div>Active monitors<b>12<span> / 12</span></b></div>
      </div>
      <div className="graph">
        <header>Response time <small>Last 24 hours</small></header>
        <div className="chart">
          <svg viewBox="0 0 840 200" preserveAspectRatio="none">
            <defs><linearGradient id="plum" x2="0" y2="1"><stop stopColor="#9a82ff" stopOpacity=".75"/><stop offset="1" stopColor="#a286ff" stopOpacity="0"/></linearGradient></defs>
            <path d={path+' V200H0Z'} fill="url(#plum)"/>
            <path d={path} fill="none" stroke="#b29aff" strokeWidth="3"/>
          </svg>
          <span className="pulse-marker"><b>124 ms</b></span>
        </div>
        <div className="hours"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>Now</span></div>
      </div>
    </div>
    <div className="demo-foot">Demo data</div>
  </div>
}

function Nepal(){
  return <div className="demo nepal">
    <div className="demo-top"><strong><img src="/laptop/summit.svg" alt=""/>Nepal AI</strong><span>English</span><i>RA</i></div>
    <div className="landscape">
      <svg viewBox="0 0 1000 340" preserveAspectRatio="none">
        <circle className="sun" cx="720" cy="143" r="97" fill="#ef593e"/>
        <path fill="#b7bfba" d="M0 113 127 68 204 148 343 31 500 173 570 101 736 185 868 71 1000 119V340H0Z"/>
        <path fill="#69879a" d="M0 157 93 107 123 112 166 68 312 211 391 130 426 103 443 105 540 10 575 47 606 60 656 136 686 131 747 201 900 64 1000 90V340H0Z"/>
        <path fill="#f9f6e9" d="m166 68 48 47-35-16 16 37-43-36-36 16zm225 62 35-27 17 2 97-95 35 37 31 13 50 76-59-53-27-7-23-36 4 46-24-17-63 55 13-34-39 26zm456-19 53-47 64 17-75 1z"/>
        <path fill="#2b5065" d="M0 113 143 186 222 144 383 239 446 166 471 178 562 93 619 143 650 127 707 190 729 186 794 209 953 102 1000 130V340H0Z"/>
        <path fill="#152e45" d="M0 141 169 234 264 202 412 270 647 193 712 223 807 230 1000 137V340H0Z"/>
      </svg>
    </div>
    <div className="nepal-head"><img src="/laptop/summit.svg" alt=""/><h3>Namaste, Rijan.</h3>
      <p>What would you like to explore?</p>
    </div>
    <div className="prompt"><span>Plan a three-day trip to Pokhara.</span><div className="mic">●</div></div>
    <div className="demo-foot">Conversation preview</div>
  </div>
}

function Campus(){
  return <div className="demo campus">
    <div className="demo-top"><strong><svg viewBox="0 0 40 40"><path d="M2 13 20 5l18 8-18 9zm4 6v11l14 6 14-6V19l-14 6z" fill="currentColor"/></svg>ASCOL CSIT Hub</strong><span>Courses</span><span>Assignments</span><i>RA</i></div>
    <div className="campus-banner">
      <small>Amrit Science Campus</small>
      <h3>First semester</h3>
      <span>BSc Computer Science &amp; Information Technology</span>
      <svg viewBox="0 0 320 200" className="college" fill="none" stroke="#e2eaff" strokeWidth="2">
        <path d="M10 195h300M21 195v-13h278v13M30 182v-12h260v12M40 82h240v10H40zm-17-8 137-65 137 65zm39-10 98-46 98 46Z"/>
        {[45,86,127,168,209,250].map(x=><g key={x} transform={'translate('+x+',92)'}><path d="M0 0v8h25V0m-2 8v60H2V8m5 1v55m6-55v55m5-55v55M0 78V68h25v10"/></g>)}
        <circle cx="160" cy="46" r="11"/>
      </svg>
    </div>
    <div className="course-list">
      <h4>My courses</h4>
      {['C Programming','Digital Logic','Mathematics I'].map((name,i)=><div className="course" key={name}><b>{['C','01','π'][i]}</b>{name}<em>{['Lab work','Assignments','Notes'][i]}</em></div>)}
    </div><div className="demo-foot">Student preview</div>
  </div>
}

function Resume(){
  return <div className="demo resume">
    <div className="demo-top"><strong><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3"><rect x="7" y="3" width="26" height="34" rx="3"/><path d="M12 11h9m-9 8h16M12 26h11"/></svg>Resume Analyzer</strong><span>Review</span><span>How it works</span></div>
    <div className="review">
      <div className="sample"><div className="paper">
        <h4>Rijan Aryal</h4><small>Software Developer</small>
        {['Profile','Experience','Skills'].map((h,i)=><div key={h}>{h}<i/><i/><i style={{width:60+i*10+'%'}}/></div>)}
        <div className="scan"/>
      </div></div>
      <div className="result"><small>Job match</small><h3>Review your fit</h3>
        <div className="score"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="53" stroke="#e2e7e3" strokeWidth="10" fill="none"/>
          <circle className="loading" cx="60" cy="60" r="53" stroke="#168b70" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="280 350" transform="rotate(-90 60 60)"/></svg>84%</div>
        <div className="skills"><span>TypeScript</span><span>React</span><span>Node.js</span></div>
        <b>Suggested edit</b><p>Describe the impact of your most recent project.</p>
      </div>
    </div><div className="demo-foot">Sample review</div>
  </div>
}
export function Demo({id,active}) {
  const Preview = {pulse:Pulse, nepal:Nepal, ascol:Campus, resume:Resume}[id];
  return <div className={'demo-wrapper'+(active?'':' paused')} aria-hidden="true"><Preview/></div>;
}

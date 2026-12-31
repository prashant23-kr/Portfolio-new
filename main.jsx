import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'

const projects=[
['E-Commerce Analytics','e-commerce-analytics-project','Excel · PostgreSQL · Power BI','How do UK retail sales vary by market and month?','I cleaned invoice data in Excel, queried sales in PostgreSQL and built a dashboard with country and invoice-date filters.'],
['VirtuBox E-Commerce Data Analysis','VirtuBox-Ecommerce-Data-Analysis','Python · Excel · Looker Studio','Which categories drive revenue on the Olist marketplace?','I joined Olist orders with product and payment records, compared category revenue and tracked late deliveries. Revenue alone cannot establish profitability.'],
['Customer Churn Analysis','Customer-Churn-Analysis','Excel · Python · MySQL · Power BI','Which customer groups have higher churn rates?','I used pandas to explore retention, joined customer records in MySQL and compared contract types and payment methods in Power BI.'],
['Music Streaming SQL Analysis','music-streaming-sql-analysis','MySQL','How concentrated is listening activity?','Across 28 SQL questions, I used NTILE(4) to group 96 listeners by play count. The most active listener accounted for 10.1% of plays.'],
['Uber Power BI Dashboard','Uber-powerbi-dashboard','Power BI','How do bookings and revenue vary by vehicle type?','I built interactive views of trip distance, booking trends and vehicle performance to compare ride activity.'],
['Blinkit Sales Analysis','blinkit-sales-analysis-powerbi','Power BI · DAX · Power Query','How do item categories perform across outlet types?','I prepared the data in Power Query and used DAX measures to compare sales and customer ratings across outlets.'],
['Business Analytics Dashboard','Business-Analytics-Dashboard-Excel','Excel','How can teams explore service, finance and order data in one workbook?','I built three dashboard views using PivotTables, PivotCharts and slicers so users can compare filtered results.'],
['Friday Desktop Assistant','Friday-The-desktop-Assistant','Python · Speech recognition','Can voice commands simplify everyday desktop tasks?','I built a voice assistant that launches applications, searches Wikipedia and sends emails.'],
['HandSpeak AI','HandSpeak-AI','Python · OpenCV · Keras','How can a webcam turn a hand gesture into speech?','I connected camera input to a gesture classifier and added text-to-speech output for recognized signs.'],
['Food Waste Management System','food-waste-management-system','Python · MERN','How much donated food reaches recipients?','In a four-person hackathon team, I worked on analytics for a donor and NGO platform, tracking donations, distribution, waste and pickup times.']
];

function Projects(){
 const [tool,setTool]=useState('All')
 const [query,setQuery]=useState('')
 const matches=projects.filter(([title,repo,stack,q,answer])=>
   (tool==='All'||stack.includes(tool)) &&
   [title,stack,q,answer].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return <>
 <input id="search" type="search" aria-label="Search projects" placeholder="Search by project or tool" value={query} onChange={e=>setQuery(e.target.value)}/>
 <div id="filters">{['All','SQL','Power BI','Python','Excel'].map(item=>
 <button key={item} aria-pressed={item===tool} className={item===tool?'active':''} onClick={()=>setTool(item)}>{item}</button>)}</div>
 <div id="count" role="status">{matches.length?matches.length+' of '+projects.length+' projects':'No matches. Try another tool or search term.'}</div>
 <main>{matches.map(([title,repo,stack,q,answer])=>
 <article key={repo}><small>{stack}</small><h3>{title}</h3><p>{q}</p>
 <details><summary>How I analyzed it</summary><p>{answer}</p></details>
 <a href={'https://github.com/prashant23-kr/'+repo} target="_blank" rel="noopener">View on GitHub ↗</a></article>)}</main>
 </>
}
function Impact(){
 const [percent,toggle]=useState(false)
 const [data,set]=useState({donated:355,distributed:328,wasted:27,wasteShare:7.6})
 React.useEffect(()=>{fetch('/api/impact').then(r=>r.json()).then(d=>{if(d.distributed+d.wasted===d.donated && d.donated>0)set(d)}).catch(()=>{})},[])
 const {donated,distributed,wasted,wasteShare}=data
 return <div className="impact">
 <div><small>Featured analysis · AccioJob hackathon</small>
 <h2>Where did the donated food go?</h2>
 <p>Of {donated} donated, {wasted} went to waste. I’d compare pickup times by location to see where a faster handoff might help.</p>
 <a href="https://github.com/prashant23-kr/food-waste-management-system">View the team project ↗</a></div>
 <div className="plot"><div className="row"><b>Donation outcomes</b><button aria-pressed={percent} onClick={()=>toggle(!percent)}>{percent?'Show counts':'Show %'}</button></div>
 <div className="track" aria-hidden="true"><div style={{width:(100-wasteShare)+'%'}}/></div>
 <div className="legend" aria-live="polite"><div>Distributed<strong>{percent?(100-wasteShare).toFixed(1)+'%':distributed}</strong></div><div>Wasted<strong>{percent?wasteShare+'%':wasted}</strong></div></div></div>
 </div>
}
function App(){
 return <>
<nav id="top"><a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a><button aria-label="Toggle theme" onClick={()=>document.body.classList.toggle('dark')}>◐</button></nav>
<header><div><small>Gorakhpur, India</small><h1>Prashant Kumar<span> Data Analyst</span></h1><p>I use SQL and Python to investigate sales and customer churn, then build Excel and Power BI dashboards to help teams decide where to act.</p><div className="row"><a className="btn primary" href="#work">Explore my work ↓</a><a className="btn" href="https://github.com/prashant23-kr">GitHub ↗</a></div></div>
</header><Impact/>
<section id="work"><small>01 / Portfolio</small><h2>Selected work</h2><Projects/></section>
<section id="about"><small>02 / Experience</small><h2>Data Analyst Intern</h2><b>AccioJob · Noida · September 2026 – Present</b><p>I review weekly student performance, flag inconsistent records and report engagement trends to help my team prioritize support. I also conduct Excel and SQL mock interviews and lead SQL debugging sessions.</p><h3>Education</h3>B.Tech in Computer Science & Engineering · Buddha Institute of Technology<div id="skills"><div><b>SQL</b><p>Joins, CTEs, window functions and customer segmentation</p></div><div><b>Python</b><p>Cleaning, merging and exploring data with pandas and NumPy</p></div><div><b>Power BI</b><p>Power Query transformations, DAX measures and dashboards</p></div><div><b>Excel</b><p>Lookups, PivotTables, charts and slicers</p></div></div></section>
<footer id="contact"><div><small>03 / Contact</small><h2>Let’s talk data.</h2><a href="mailto:prashant.kumar3948@gmail.com">prashant.kumar3948@gmail.com ↗</a></div><a className="btn" href="https://www.linkedin.com/in/prashant-kumar238/">LinkedIn ↗</a><a href="#top">Back to top ↑</a></footer>
</>
}
createRoot(document.getElementById('root')).render(<App/>)

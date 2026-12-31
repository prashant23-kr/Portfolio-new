import '@fontsource-variable/manrope/index.css'
import '@fontsource/fraunces/400.css'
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
,["Calculator project","Calculator-project","GitHub"],["Prashant","Prashant","GitHub"],["50 JOINS QUESTION","50-JOINS-QUESTION","SQL"],["Salary Prediction","Salary-Prediction","Machine learning"],["excel movie ratings analysis","excel-movie-ratings-analysis","Excel"],["QR code Generator","QR-code-Generator","GitHub"],["RAG Based AI Career Guidance","RAG-Based-AI-Career-Guidance","Machine learning"],["Spam Detection Naive Bayes","Spam-Detection-Naive-Bayes","Machine learning"],["PowerBI DAX Practice","PowerBI-DAX-Practice","Power BI"],["housing price ml project","housing-price-ml-project","Machine learning"],["SQL","SQL-","SQL"],["Cryptocurrency","Cryptocurrency","GitHub"],["Hackathon Project Dashboard","Hacakthon-Project-Dashboard","GitHub"],["SQL Daily Practice Questions","SQL-Daily-Practice-Questions","SQL"],["Top 50 Basic to Advance Question on SQL","Top-50-Basic-to-Advance-Question-on-SQL","SQL"],["Data Ware House Project","Data-Ware-House-Project","SQL"],["Mnist Neural Network","Mnist-Neural-Network","Machine learning"],["Employee Productivity Analysis","Employee-Productivity-Analysis","GitHub"],["image detection","image-detection","Machine learning"],["SQL","SQL","SQL"]];

function Projects(){
 const [tool,setTool]=useState('All')
 const [query,setQuery]=useState('')
 const [all,expand]=useState(false)
 const matches=projects.filter(([title,repo,stack,q,answer])=>
   (tool==='All'||stack.includes(tool)) &&
   [title,stack,q,answer].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return <>
 <input id="search" type="search" aria-label="Search projects" placeholder="Search by project or tool" value={query} onChange={e=>{setQuery(e.target.value);expand(false)}}/>
 <div id="filters">{['All','SQL','Power BI','Python','Excel','Machine learning'].map(item=>
 <button key={item} aria-pressed={item===tool} className={item===tool?'active':''} onClick={()=>{setTool(item);expand(false)}}>{item}</button>)}</div>
 <div id="count" role="status">{matches.length?matches.length+' of '+projects.length+' projects':'No matches. Try another tool or search term.'}</div>
 <main>{matches.slice(0,all?matches.length:6).map(([title,repo,stack,q,answer])=>
 <article key={repo}><small>{stack}</small><h3>{title}</h3><p>{q}</p>
 {answer && <details><summary>How I analyzed it</summary><p>{answer}</p></details>}
 <a href={'https://github.com/prashant23-kr/'+repo} target="_blank" rel="noopener">View on GitHub ↗</a></article>)}</main>{matches.length>6&&<button className="more" onClick={()=>expand(!all)}>{all?"Show fewer":"View all "+matches.length+" entries ↓"}</button>}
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
 <p>Waste accounted for {wasted} of {donated} recorded donations. I’d compare pickup times by location to see where a faster handoff might help.</p>
 <a href="https://github.com/prashant23-kr/food-waste-management-system">View the team project ↗</a></div>
 <div className="plot"><div className="row"><b>Donation outcomes</b><button aria-pressed={percent} onClick={()=>toggle(!percent)}>{percent?'Show counts':'Show %'}</button></div>
 <div className="track" aria-hidden="true"><div style={{width:(100-wasteShare)+'%'}}/></div>
 <div className="legend" aria-live="polite"><div>Distributed<strong>{percent?(100-wasteShare).toFixed(1)+'%':distributed}</strong></div><div>Wasted<strong>{percent?wasteShare+'%':wasted}</strong></div></div></div>
 </div>
}

const mail='prashant.kumar3948@gmail.com'
function Social(){
 return <div className="row social"><a href="https://www.linkedin.com/in/prashant-kumar238/">LinkedIn ↗</a><a href="https://github.com/prashant23-kr">GitHub ↗</a><a href={'mailto:'+mail}>Email ↗</a></div>
}
function Contact(){
 const [msg,set]=useState('')
 return <footer id="contact"><div><small>03 / Contact</small><h2>Let’s talk data.</h2><a href={'mailto:'+mail}>{mail}</a><p>Noida, India</p><Social/></div>
 <div><label htmlFor="note">A message for Prashant</label><textarea id="note" rows="4" maxLength="600" placeholder="Tell me about a role or project…" value={msg} onChange={e=>set(e.target.value)}/>
 <a className="btn primary" href={'mailto:'+mail+'?subject=Portfolio%20enquiry&body='+encodeURIComponent(msg)}>Open email draft ↗</a><p>Review and send in your email app.</p></div></footer>
}
function Landscape(){
 return <svg viewBox="0 0 480 470" aria-hidden="true">
 <defs><clipPath id="arch"><path d="M20 450V235a220 220 0 0 1 440 0V450Z"/></clipPath></defs>
 <g clipPath="url(#arch)"><rect width="480" height="470" fill="#efe1ce"/>
 <circle cx="314" cy="156" r="83" fill="#da7147"/>
 {Array.from({length:24},(_,i)=><path key={i} stroke="#fff8eb" opacity=".48" d={'M0 '+i*20+'h480'}/>)}
 {['#cf9979','#ae6260','#713e52','#37263c'].map((c,i)=><g key={c} transform={'translate(0 '+i*53+')'}>
 <path fill={c} d={i%2?'M0 135Q140 150 249 233T500 160V500H0Z':'M0 268C155 312 254 100 500 155V500H0Z'}/>
 {Array.from({length:16},(_,j)=><path key={j} fill="none" stroke="#ffebce" opacity=".36" transform={'translate(0 '+j*5+')'} d={i%2?'M0 135Q140 150 249 233T500 160':'M0 268C155 312 254 100 500 155'}/>)}</g>)}
 </g></svg>
}
function App(){return <>
 <nav id="top"><a href="#work">Projects</a><a href="#about">Experience</a><a href="#contact">Contact</a><button aria-label="Toggle theme" onClick={()=>document.body.classList.toggle('dark')}>◐</button></nav>
 <header><div><small>Noida, India</small><h1>Prashant Kumar<span>Data Analyst</span></h1>
 <p>I study how customers shop, why they leave and where sales change. I use SQL, Python, Excel and Power BI to turn those patterns into decisions.</p>
 <div className="row"><a className="btn primary" href="#work">Explore projects ↓</a><a className="btn" href="#contact">Get in touch ↗</a></div><Social/></div><Landscape/></header>
 <Impact/>
 <section id="work"><small>01 / Portfolio</small><h2>Projects & practice</h2><Projects/></section>
 <section id="about"><small>02 / Experience</small><h2>Data Analyst Intern</h2><b>AccioJob · Noida · September 2026 – Present</b><p>I review weekly student performance, flag inconsistent records and report engagement trends to help my team prioritize support. I also conduct Excel and SQL mock interviews and lead SQL debugging sessions.</p><h3>Education</h3>B.Tech in Computer Science & Engineering · Buddha Institute of Technology<div id="skills"><div><b>SQL</b><p>Joins, CTEs, window functions and customer segmentation</p></div><div><b>Python</b><p>Cleaning, merging and exploring data with pandas and NumPy</p></div><div><b>Power BI</b><p>Power Query transformations, DAX measures and dashboards</p></div><div><b>Excel</b><p>Lookups, PivotTables, charts and slicers</p></div></div></section>
 <Contact/><a className="top" href="#top">Back to top ↑</a></>}
createRoot(document.getElementById('root')).render(<App/>)
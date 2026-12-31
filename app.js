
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
function controls(id,labels,run){
 const parent=document.getElementById(id);
 labels.forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{for(const child of parent.children){child.classList.toggle('active',child===b);child.setAttribute('aria-pressed',child===b)}run(label,i)};
 parent.append(b);
 });parent.firstChild.click()
}
controls('tiers',['All','Heavy','Regular','Light'],(name,i)=>{
 document.getElementById('value').innerHTML='<strong>'+[96,24,48,24][i]+'</strong>'+name+' · '+[100,25,50,25][i]+'%';
 document.getElementById('ring').style.background='conic-gradient('+['#f4dfb9','#c89860','#b58b83'].map((c,j)=>(i&&i!==j+1?'#514539':c)+[' 0 25%',' 25% 75%',' 75% 100%'][j]).join(',')+')'
});
let category='All';
const searchBox=document.getElementById('search');
function render(filter){
 category=filter;
 let total=0;
 document.querySelector('main').innerHTML=projects.map(([title,repo,stack,q,answer],i)=>{
 if(filter!=='All'&&!stack.includes(filter))return '';
 if(![title,stack,q,answer].join(' ').toLowerCase().includes(searchBox.value.trim().toLowerCase()))return '';
 total++;
 return `<article><small>${String(i+1).padStart(2,'0')} / ${stack}</small><h3>${title}</h3><p>${q}</p><details><summary>Approach</summary><p>${answer}</p></details><a href="https://github.com/prashant23-kr/${repo}" target="_blank" rel="noopener">View on GitHub ↗</a></article>`
 }).join('')
 document.getElementById('count').textContent=total ? total+' of '+projects.length+' projects' : 'No matches. Clear your search or choose All.';
}
controls('filters',['All','SQL','Power BI','Python','Excel'],render);
searchBox.oninput=()=>render(category);

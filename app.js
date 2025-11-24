
const sampleWeeks = [
{week: 'S1', in: 50, out: 30},
{week: 'S2', in: 30, out: 70},
{week: 'S3', in: 20, out: 10},
{week: 'S4', in: 0, out: 60},
{week: 'S5', in: 40, out: 20},
{week: 'S6', in: 10, out: 55},
];

let chart; // Chart.js instance

function computeStockSeries(initial, weeks){
const labels = [], net = [], cumStock = [];
let stock = initial;
for(const w of weeks){
labels.push(w.week);
const delta = w.in - w.out;
stock = stock + delta;
net.push(delta);
cumStock.push(stock);
}
return {labels, net, cumStock};
}

function renderTable(initial, weeks, cumStock){
const tbody = document.querySelector('#weeksTable tbody');
tbody.innerHTML = '';
let stock = initial;
weeks.forEach((w,i)=>{
const delta = w.in - w.out;
stock = cumStock[i];
const tr = document.createElement('tr');
tr.innerHTML = `<td>${w.week}</td><td>${w.in}</td><td>${w.out}</td><td>${delta>0?'+':' '}${delta}</td><td>${stock}</td>`;
tbody.appendChild(tr);
});
}

function renderAlerts(cumStock, threshold){
const ul = document.getElementById('alertsList');
ul.innerHTML = '';
cumStock.forEach((s,i)=>{
if(s <= threshold){
const li = document.createElement('li');
li.textContent = `Alerte: le stock est bas (${s} unités) à la semaine ${sampleWeeks[i].week}. Pensez à réapprovisionner.`;
ul.appendChild(li);
}
});
if(ul.children.length===0){
ul.innerHTML = '<li style="background:#f3fff4;border:1px solid #d7f5d8;color:#17531a">Aucune alerte — stock suffisant.</li>';
}
}

function renderChart(labels, cumStock){
const ctx = document.getElementById('stockChart').getContext('2d');
if(chart) chart.destroy();
chart = new Chart(ctx, {
type: 'line',
data: {
labels,
datasets: [{
label: 'Stock (unités)',
data: cumStock,
fill: true,
tension: 0.35,
pointRadius:6,
borderWidth:2
}]
},
options: {
responsive:true,
plugins:{legend:{display:false}},
scales:{
y:{beginAtZero:true}
}
}
});
}

function updateAll(){
const initial = Number(document.getElementById('initialStock').value) || 0;
const threshold = Number(document.getElementById('reorderThreshold').value) || 0;
const {labels, net, cumStock} = computeStockSeries(initial, sampleWeeks);
renderTable(initial, sampleWeeks, cumStock);
renderAlerts(cumStock, threshold);
renderChart(labels, cumStock);
}

// bouton appliquer
document.getElementById('applyBtn').addEventListener('click', updateAll);

// initial render
updateAll();

// Pour l'exemple : fonction pour ajouter une semaine (interface simple)
window.addWeek = function(wk, entry, out){
sampleWeeks.push({week: wk, in: entry, out: out});
updateAll();
}
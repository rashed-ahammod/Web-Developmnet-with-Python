let expenses=JSON.parse(localStorage.getItem("expenses"))||[];

let editIndex=-1;

const form=document.getElementById("expenseForm");

const table=document.getElementById("expenseTable");

const btn=document.getElementById("submitBtn");

let chart;

display();

form.addEventListener("submit",function(e){

e.preventDefault();

const title=document.getElementById("title").value.trim();

const amount=parseFloat(document.getElementById("amount").value);

const category=document.getElementById("category").value;

const date=document.getElementById("date").value;

const payment=document.getElementById("payment").value;

if(title==""||amount<=0||category==""||date==""||payment==""){

alert("Please fill all fields correctly.");

return;

}

const expense={title,amount,category,date,payment};

if(editIndex==-1){

expenses.push(expense);

}else{

expenses[editIndex]=expense;

editIndex=-1;

btn.innerText="Add Expense";

}

save();

form.reset();

});

function display(){

table.innerHTML="";

expenses.forEach((e,index)=>{

table.innerHTML+=`

<tr>

<td>${e.title}</td>

<td>${e.amount}</td>

<td>${e.category}</td>

<td>${e.date}</td>

<td>${e.payment}</td>

<td>

<button class="edit" onclick="editExpense(${index})">

Edit

</button>

<button class="delete" onclick="deleteExpense(${index})">

Delete

</button>

</td>

</tr>

`;

});

summary();

drawChart();

}

function editExpense(index){

const e=expenses[index];

document.getElementById("title").value=e.title;

document.getElementById("amount").value=e.amount;

document.getElementById("category").value=e.category;

document.getElementById("date").value=e.date;

document.getElementById("payment").value=e.payment;

editIndex=index;

btn.innerText="Update Expense";

}

function deleteExpense(index){

if(confirm("Delete this expense?")){

expenses.splice(index,1);

save();

}

}

function save(){

localStorage.setItem("expenses",JSON.stringify(expenses));

display();

}

document.getElementById("resetBtn").onclick=()=>{

form.reset();

editIndex=-1;

btn.innerText="Add Expense";

};

function summary(){

const amounts=expenses.map(e=>e.amount);

const total=amounts.reduce((a,b)=>a+b,0);

const highest=amounts.length?Math.max(...amounts):0;

const lowest=amounts.length?Math.min(...amounts):0;

const avg=amounts.length?(total/amounts.length).toFixed(2):0;

document.getElementById("totalExpense").innerHTML=total;

document.getElementById("transactions").innerHTML=expenses.length;

document.getElementById("highest").innerHTML=highest;

document.getElementById("lowest").innerHTML=lowest;

document.getElementById("average").innerHTML=avg;

}

document.getElementById("clearBtn").onclick=()=>{

if(confirm("Delete all expenses?")){

expenses=[];

save();

}

};

document.getElementById("exportBtn").onclick=()=>{

let csv="Title,Amount,Category,Date,Payment\n";

expenses.forEach(e=>{

csv+=`${e.title},${e.amount},${e.category},${e.date},${e.payment}\n`;

});

const blob=new Blob([csv],{type:"text/csv"});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="expenses.csv";

a.click();

};

function drawChart(){

const categories={};

expenses.forEach(e=>{

categories[e.category]=(categories[e.category]||0)+e.amount;

});

if(chart){

chart.destroy();

}

chart=new Chart(document.getElementById("expenseChart"),{

type:"pie",

data:{

labels:Object.keys(categories),

datasets:[{

data:Object.values(categories)

}]

}

});

}
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach((task,index)=>{

list.innerHTML += `
<li>
${task}
<button onclick="deleteTask(${index})">
Delete
</button>
</li>
`;

});

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function addTask(){

let input =
document.getElementById("taskInput");

if(input.value==="") return;

tasks.push(input.value);

input.value="";

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

displayTasks();

let products = [

{
name:"HP Laptop",
category:"Laptop",
price:50000,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
name:"Dell Laptop",
category:"Laptop",
price:65000,
image:"C:/Users/nagad/OneDrive/Desktop/Internship tasks/download.jpg"
},

{
name:"Samsung Mobile",
category:"Mobile",
price:25000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},

{
name:"iPhone",
category:"Mobile",
price:80000,
image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
}

];

function showProducts(data){

let container =
document.getElementById(
"productContainer"
);

container.innerHTML = "";

data.forEach(product=>{

container.innerHTML += `

<div class="card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p>${product.category}</p>

<p>₹${product.price}</p>

</div>

`;

});

}

function filterProducts(){

let value =
document.getElementById("filter").value;

if(value==="all"){

showProducts(products);

}else{

showProducts(
products.filter(
p=>p.category===value
)
);

}

}

function sortProducts(){

products.sort(
(a,b)=>a.price-b.price
);

showProducts(products);

}

showProducts(products);
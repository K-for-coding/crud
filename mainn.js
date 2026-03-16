let title =document.getElementById("title")
let price =document.getElementById("price")
let taxes =document.getElementById("taxes")
let ads =document.getElementById("ads")
let discount =document.getElementById("discount")
let total =document.getElementById("total")
let count =document.getElementById("count")
let category =document.getElementById("category")
let create =document.getElementById("create")
let searching =document.getElementById("search")
let searchtitle =document.getElementById("srctit")
let searchcategory =document.getElementById("srccat")
let mood="create"
let ih

function getotal (){
if (price.value!="") {
let result =(+price.value + +taxes.value + +ads.value)-discount.value
total.innerHTML=result
total.style.backgroundColor="green"
}

else {
total.innerHTML=" "
total.style.backgroundColor="red"
}

}

let data
if (localStorage.getItem("product")!=null) {
    
data=JSON.parse(localStorage.getItem("product"))

} else {
   data=[] 
}

create.onclick=function(){

let pro={
title:title.value,
price:price.value,
taxes:taxes.value,
ads:ads.value,
discount:discount.value,
total:total.innerHTML,
count:count.value,
category:category.value
}

if(title.value!="" && price.value!="" && category.value!="" && pro.count<100){
if (mood=="create") {
    
if (pro.count>1) {
    
for (let i = 0; i < pro.count; i++) {
    data.push(pro)}
} else {
    data.push(pro)
}}
clearall()
}


else{
data[ih]=pro
create.innerHTML="create"
count.style.display="block"
mood="create"
}


localStorage.setItem("product", JSON.stringify(data))
console.log(data)
show()
}

function clearall(){
title.value=""
price.value=""
taxes.value=""
ads.value=""
discount.value=""
total.innerHTML=""
count.value=""
category.value=""
}

function show(){
let table=""
for (let i = 0; i < data.length; i++) {
table+=`
<tr>
<td>${i+1}</td>
<td>${data[i].title}</td>
<td>${data[i].price}</td>
<td>${data[i].taxes}</td>
<td>${data[i].ads}</td>
<td>${data[i].discount}</td>
<td>${data[i].total}</td>
<td>${data[i].category}</td>
<td><button id="upd" onclick="update(${i})" >Update</button></td>
<td><button id="del" onclick="deleting(${i})" > delete</button></td>
</tr>
   ` 
}
document.getElementById("tbody").innerHTML=table

let deleteall=document.getElementById("deleteall")

if (data.length>0) {
deleteall.innerHTML=`
<button onclick="deleteee()">delete (${data.length})</button>
`
} else {
  deleteall.innerHTML=""  
}
}
show()

function deleting(i){
data.splice(i,1)
localStorage.product=JSON.stringify(data)
show()
}

function deleteee(){
localStorage.clear()
data.splice(0)
show()
}

function update(i){
title.value=data[i].title
price.value=data[i].price
taxes.value=data[i].taxes
ads.value=data[i].ads
discount.value=data[i].discount
getotal()
category.value=data[i].category
count.style.display="none"
create.innerHTML="update"
ih=i
mood="update"
scroll({
top:0,
behavior:"smooth"
}
)
}

let searchmood="title"

function search(id) {
   if (id=="srctit") {
    searchmood="title"
    searching.placeholder="search by title"
   } 

   else{
    searchmood="category"
    searching.placeholder="search by category"
   } 

   searching.focus()
console.log(searchmood)
}




function check(value){
let table=""
if(searchmood="title"){
for (let i = 0; i < data.length; i++) {
if (data[i].title.toLowerCase().includes(value.toLowerCase())) {
table+=
`<tr>
<td>${i+1}</td>
<td>${data[i].title}</td>
<td>${data[i].price}</td>
<td>${data[i].taxes}</td>
<td>${data[i].ads}</td>
<td>${data[i].discount}</td>
<td>${data[i].total}</td>
<td>${data[i].category}</td>
<td><button id="upd" onclick="update(${i})" >Update</button></td>
<td><button id="del" onclick="deleting(${i})" > delete</button></td>
</tr>
` 
console.log(i)
} 
}
}

else{
for (let i = 0; i < data.length; i++) {
if (data[i].title.toLowerCase().includes(value.toLowerCase())) {
table+=
`<tr>
<td>${i+1}</td>
<td>${data[i].title}</td>
<td>${data[i].price}</td>
<td>${data[i].taxes}</td>
<td>${data[i].ads}</td>
<td>${data[i].discount}</td>
<td>${data[i].total}</td>
<td>${data[i].category}</td>
<td><button id="upd" onclick="update(${i})" >Update</button></td>
<td><button id="del" onclick="deleting(${i})" > delete</button></td>
</tr>
` 
}}
}document.getElementById("tbody").innerHTML=table}
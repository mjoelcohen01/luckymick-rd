function randomNumber(){
return Math.floor(Math.random()*10)
}

function rollDice(dice){
return setInterval(()=>{
dice.innerText=randomNumber()
},80)
}

function generateNumbers(){

let d1=document.getElementById("dice1")
let d2=document.getElementById("dice2")
let d3=document.getElementById("dice3")

let i1=rollDice(d1)
let i2=rollDice(d2)
let i3=rollDice(d3)

setTimeout(()=>{

clearInterval(i1)
clearInterval(i2)
clearInterval(i3)

let n1=randomNumber()
let n2=randomNumber()
let n3=randomNumber()

d1.innerText=n1
d2.innerText=n2
d3.innerText=n3

updateChart()

},2000)

}

function updateChart(){

let data=[]

for(let i=0;i<10;i++){
data.push(Math.floor(Math.random()*50))
}

chart.data.datasets[0].data=data
chart.update()

}

let ctx=document.getElementById("chart").getContext("2d")

let chart=new Chart(ctx,{
type:'bar',
data:{
labels:["0","1","2","3","4","5","6","7","8","9"],
datasets:[{
label:"Frecuencia estimada",
data:[10,12,8,15,6,20,9,14,11,7]
}]
}
})

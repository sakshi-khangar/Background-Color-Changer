const button = document.getElementById("btn");


const colors=['green','yellow','pink','red','brown','purple']
let index=0;
button.addEventListener("click",()=>{
    document.body.style.backgroundColor=colors[index]
    index=(index+1)%colors.length;
})


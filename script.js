const button=document.querySelector("button")
const text=document.querySelector("h1")
    console.log(text.textContent)
button.addEventListener('click',()=>{
    
    text.textContent=`Random no ${parseInt(Math.random()*10)} is generated`
})
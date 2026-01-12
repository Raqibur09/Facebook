let Playerone= document.querySelector(".Playerone_input")
let Playeronebutton= document.querySelector(".Playeronebutton")

console.log(Playeronebutton)

Playeronebutton.addEventListener("click",()=>{
        if(Playerone.value){
                console.log(Playerone.value)
        }else{
                console.log('Please Enter Some Value')
        }
})
function contact_form(){ 
    const email  = document.querySelector(".email").value.trim()
     const name = document.querySelector(".name").value.trim()
      const message  = document.querySelector(".message").value.trim()
    if(email == "" ){
        alert("Please fill all fields")
    }else if(message ==""){
        alert("Please fill out all fields")
    }
    else if(name ==""){
        alert("PLease fill all fields before submitting")
    }
    else{
        alert(`Thank you ${name} for reaching out!`)
    }
}
document.querySelector(".contact-form").addEventListener("submit",function(event){
    event.preventDefault()
    contact_form()
})
const button = document.querySelectorAll("button")
button.addEventListener("mouseover", setDark)
button.addEventListener("mouseout", setLight)
 function setDark(){
    document.body.style.background = "black"
}
function setLight(){
    document.body.style.background = "white"
}
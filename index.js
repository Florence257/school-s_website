function home(){
const date = new Date()
const displayed_date = date.getHours()
const header = document.createElement("h2")
const first_div = document.querySelector(".second-div")
first_div.innerHTML = ""
first_div.append(header)
if(displayed_date < 12){
    header.textContent = "Good morning!\n Welcome to Cradle academy"
}else if(displayed_date >=12 && displayed_date <16){
    header.textContent = `Good afternoon!\n Welcome to Cradle academy`
}else if(displayed_date >= 16 && displayed_date < 21){
    header.textContent = "Good Evening! Welcome to Cradle academy" 
}else{
    header.textContent = " Good Day! \n Welcome to Cradle academy"
}

}
    home()



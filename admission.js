function admission(){
    let valid = true
    const date = document.querySelector("#date").value.trim()
    const the_date = new Date()
   the_date.setHours(0,0,0,0)
    const real_date = new Date(date)
    const email = document.querySelector("#email").value.trim()
    const first_name = document.querySelector("#fname").value.trim()
    const last_name = document.querySelector("#lname").value.trim()
    const middle_name = document.querySelector("#mname").value.trim()
    const select =  document.querySelector("#select").value.trim()
    const select_2 = document.querySelector("#select_2").value.trim()
    const select_3 = document.querySelector("#select_3").value.trim()
    const select_4 = document.querySelector("#select_4").value.trim()
    const pay = document.querySelector("#payment")
    document.querySelectorAll("span").forEach(el => el.textContent = "")
    if(first_name == ""){
         document.querySelector(".error_fname").textContent ="Please fill the first-name field!"
        valid = false
    } if(last_name == ""){
         document.querySelector(".error_lname").textContent="Please fill the last-name field!"
        valid = false
    }  if(middle_name == ""){
        document.querySelector(".error_mname").textContent="Please fill the middle-name field!"
        valid = false
    }
     if(email == ""){
        document.querySelector(".error_email").textContent = "Please input your email!"
        valid = false
        }
    
     if(date == ""){
        document.querySelector(".error_date").textContent = "Please select a date for resumption!"
    }
     if ( real_date < the_date ){
document.querySelector(".error_date").textContent = "Please set correct date of resumption!"
    }
    if(select == "" 
         ){
            document.querySelector(".select").textContent="Please select an option!"
        valid = false
    } if(select_2 == "" 
         ){
            document.querySelector(".select_2").textContent="Please select an option!"
            valid = false }if(select_3 == "" 
         ){
            document.querySelector(".select_3").textContent="Please select an option!"
            valid = false }if(select_4 == "" 
         ){
            document.querySelector(".select_4").textContent="Please select an option!"
            valid = false }
     if(pay.files.length == 0){
        document.querySelector(".error_pay").textContent = "Please select proof of payment"
        valid = false
    }
    
    if(valid){
        alert(`Thank you ${first_name} ${middle_name} ${last_name} for registering with us. We hope you have the best experience!👌`)
    }
}
document.querySelector("#form").addEventListener("submit",function(event){
    event.preventDefault()
    admission()
})
document.querySelector("#lname").addEventListener("input", () => {
    document.querySelector(".error_lname").textContent = "";
});
document.querySelector("#mname").addEventListener("input", () => {
    document.querySelector(".error_mname").textContent = "";
});
document.querySelector("#email").addEventListener("input", () => {
    document.querySelector(".error_email").textContent = "";
});
document.querySelector("#date").addEventListener("change", () => {
    document.querySelector(".error_date").textContent = "";

document.querySelector(".error_date").textContent = "Please set correct date of resumption"
    
});
document.querySelector("#payment").addEventListener("change", () => {
    document.querySelector(".error_pay").textContent = "";
});
document.querySelector("#select").addEventListener("change", () => {
    document.querySelector(".select").textContent = "";
});
document.querySelector("#select_2").addEventListener("change", () => {
    document.querySelector(".select").textContent = "";
});
document.querySelector("#select_3").addEventListener("change", () => {
    document.querySelector(".select").textContent = "";
});
document.querySelector("#select_4").addEventListener("change", () => {
    document.querySelector(".select").textContent = "";
});

const form = document.querySelector('form')

const nameErr = document.querySelector
('#nameErr')
const emailErr = document.querySelector
('#emailErr')
const phoneErr = document.querySelector
('#phoneErr')
const dobErr = document.querySelector
('#dobErr') 
const pwdErr = document.querySelector
('#pwdErr')

console.log(form)

form.addEventListener('submit', (e)=>{
    e.preventDefault()

    const userData = {
        fullName:form.fullname.value.trim(),
        email:form.email.value.trim(),
        phone:form.phone.value.trim(),
        dob:form.dob.value.trim(),
        password:form.password.value.trim()
    }

    if(!userData.fullName){
        nameErr.textContent = "fullName is required"
        form.fullname.style.borderColor = "red"
        setTimeout(() => {
            nameErr.textContent = ""
            form.fullname.style.borderColor = "#aaa"
        }, 3000);

        form.fullname.addEventListener('keypress', ()=>{
            nameErr.textContent = ""
            form.fullname.style.borderColor = "#aaa"
        })
    }

    if(!userData.email){
        emailErr.textContent ="Email is required"
        form.email.style.borderColor = "red"
         setTimeout(() => {
            emailErr.textContent = ""
            form.email.style.borderColor = "#aaa"
         }, 3000);
    }
    if(!userData.phone){
        phoneErr.textContent = "phone is required"
        form.phone.style.borderColor = "red"
         setTimeout(() => {
            phoneErr.textContent = ""
            form.phone.style.borderColor = "#aaa"
         }, 3000);
    }
    if(!userData.dob){
        dobErr.textContent = "Date of Birth is required"
        form.dob.style.borderColor = "red"
         setTimeout(() => {
            dobErr.textContent = ""
            form.dob.style.borderColor = "#aaa"
         }, 3000);
    }
    if(!userData.pwd){
        pwdErr.textContent = "password is required"
        form.password.style.borderColor = "red"
         setTimeout(() => {
            pwdErr.textContent = ""
            form.password.style.borderColor = "#aaa"
         }, 3000);
    }
})

    

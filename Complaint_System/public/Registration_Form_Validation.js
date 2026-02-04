
//accessing all input fields
let Name=document.getElementById("name")
let Email=document.getElementById("email")
let Phone=document.getElementById("phone")
let area=document.getElementById("area")
let landmark=document.getElementById("landmark")
let issueType=document.getElementById("issue_type")
let date=document.getElementById("date")
let explain=document.getElementById("explain")

// ---------------------------- function to ensure name field is not empty --------------
function NameValidator(){

     //deletion of previous message
    let previousMessage = document.getElementById('NameMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let Nmessage = document.createElement('p') //creating paragraph to display message

    if (Name.value.trim() === "") { //if name not inserted
        Nmessage.innerHTML = `You cannot leave field empty, fill it`
        Nmessage.setAttribute('id', 'NameMessage')
        Nmessage.style.color = "red"
        Nmessage.style.fontSize="12px"
        document.getElementById('nameBox').appendChild(Nmessage)
        return false
    }
    else{
        return true
    }

}

//------------------------------------ function to validate email -------------------------
function EmailValidator(){

    //deleting previous message if any
    let previousMessage = document.getElementById('emailMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let message = document.createElement('p')
    message.setAttribute('id', 'emailMessage')

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (Email.value.trim() === "") {
        message.innerHTML = "You cannot leave field empty, fill it"
        message.style.color = "red"
        message.style.fontSize = "12px"
        document.getElementById('emailBox').appendChild(message)
        return false
    }
    else if (!emailRegex.test(Email.value)) {
        message.innerHTML = "Invalid email format"
        message.style.color = "red"
        message.style.fontSize = "12px"
        document.getElementById('emailBox').appendChild(message)
        return false
    }
    else {
        return true
    }

}
//------------------------------------ function to phone number using regular expressions -------------------------
function PhoneValidator(){

    //deleting previous message if any
    let previousMessage = document.getElementById('PhMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let message = document.createElement('p')
    message.setAttribute('id', 'PhMessage')

    const Phregex = /^[0-9]{11}$/;

    if (Phone.value.trim() === "") {
        message.innerHTML = "You cannot leave field empty, fill it"
        message.style.color = "red"
        message.style.fontSize = "12px"
        document.getElementById('PhBox').appendChild(message)
        return false
    }
    else if (!Phregex.test(Phone.value)) {
        message.innerHTML = "Invalid mobile number format"
        message.style.color = "red"
        message.style.fontSize = "12px"
        document.getElementById('PhBox').appendChild(message)
        return false
    }
    else {
        return true
    }

}

// ---------------------------- function to ensure area field is not empty --------------
function AreaValidator(){

     //deletion of previous message
    let previousMessage = document.getElementById('AreaMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let Nmessage = document.createElement('p') //creating paragraph to display message

    if (area.value.trim() === "") { //if area name not inserted
        Nmessage.innerHTML = `You cannot leave field empty, fill it`
        Nmessage.setAttribute('id', 'AreaMessage')
        Nmessage.style.color = "red"
        Nmessage.style.fontSize="12px"
        document.getElementById('AreaBox').appendChild(Nmessage)
        return false
    }
    else{
        return true
    }

}

// ---------------------------- function to ensure landmark field is not empty --------------
function LandmarkValidator(){

     //deletion of previous message
    let previousMessage = document.getElementById('LandmarkMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let Nmessage = document.createElement('p') //creating paragraph to display message

    if (landmark.value.trim() === "") { //if area name not inserted
        Nmessage.innerHTML = `You cannot leave field empty, fill it`
        Nmessage.setAttribute('id', 'LandmarkMessage')
        Nmessage.style.color = "red"
        Nmessage.style.fontSize="12px"
        document.getElementById('landmarkBox').appendChild(Nmessage)
        return false
    }
    else{
        return true
    }

}

// ---------------------------- function to ensure that issue type is selected --------------
function IssueValidator(){

     //deletion of previous message
    let previousMessage = document.getElementById('IssueMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let Nmessage = document.createElement('p') //creating paragraph to display message

    if (issueType.value === "") { //if area name not inserted
        Nmessage.innerHTML = `Choose Type of issue`
        Nmessage.setAttribute('id', 'IssueMessage')
        Nmessage.style.color = "red"
        Nmessage.style.fontSize="12px"
        document.getElementById('IssueBox').appendChild(Nmessage)
        return false
    }
    else{
        return true
    }

}

// ------------------------------------ function to set todays date on  ------------------------
function dateSet(){
    const today = new Date().toISOString().split("T")[0];
    date.value = today;
}

dateSet() //calling function to add current in dom

// ---------------------------- function to ensure description field is not empty --------------
function ExValidator(){

     //deletion of previous message
    let previousMessage = document.getElementById('ExplainMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    let Nmessage = document.createElement('p') //creating paragraph to display message

    if (explain.value.trim() === "") { //if area name not inserted
        Nmessage.innerHTML = `You cannot leave field empty, fill it`
        Nmessage.setAttribute('id', 'ExplainMessage')
        Nmessage.style.color = "red"
        Nmessage.style.fontSize="12px"
        document.getElementById('explain_dev').appendChild(Nmessage)
        return false
    }
    else{
        return true
    }

}

// -------------------------  application of event listener on fields  -------------------
Name.addEventListener("input",NameValidator)
Email.addEventListener("input",EmailValidator)
Phone.addEventListener("input",PhoneValidator)
area.addEventListener("input",AreaValidator)
explain.addEventListener("input",ExValidator)
landmark.addEventListener("input",LandmarkValidator)
issueType.addEventListener("change",IssueValidator)

// ------------------------------------------ button logic for submission button  -------------------

let button = document.getElementById('SubButton') // accessign button

button.addEventListener('click', (e) => {
    

    //stroring value returned from validation functions
    let NameResponse=NameValidator()
    let EmailResponse=EmailValidator()
    let PhoneResponse=PhoneValidator()
    let AreaResponse=AreaValidator()
    let ExpResponse=ExValidator()
    let LandmarkResponse=LandmarkValidator()
    let IssueResponse=IssueValidator()

    //deletion of previous message
    let previousMessage = document.getElementById('FinalMessage')
    if (previousMessage) {
        previousMessage.remove()
    }

    if (NameResponse != true || EmailResponse != true || PhoneResponse != true || AreaResponse != true || ExpResponse != true || LandmarkResponse != true || IssueResponse != true) {
        e.preventDefault()
        let message = document.createElement('p')
        message.setAttribute('id', 'FinalMessage')
        message.innerHTML = `Correct the things mentioned under fields in red`  //message fro empty field
        message.style.color = 'red'
        document.getElementById("SubButton").before(message) //insertion of message

    }
    else {

    }
    
})



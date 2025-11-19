document.getElementById("Registration-form").addEventListener("submit",(event) => {
    event.preventDefault();
    // Prevent Default
    let fullname = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmpasword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (fullname === ""){
        message.textContent = "Name is required";
        message.style.color = "red";
        return; 
    }
if (fullname.length < 3){
    message.textContent = "The minimum character limit is 3";
    message.style.color = "red";
    return;
}
if (age === "" || isNaN(age) || age < 18){
    message.textContent = "Age is required and must be 10 and above";
    message.style.color = "red";

}
if (password !== confirmPassword){
    message.textContent = "Password don't match";
    message.style.color = "red";
}

message.textContent = "Registration was sucessfull";
message.style.color = "green";


});  

// VERSION CONTROL , Helps to record any changs made in your conding
// GiHub is an example of Version Control online
 


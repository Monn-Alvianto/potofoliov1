function sendMail(){
  let parms ={
    name : document.getElementById("name").value,
    email : document.getElementById("email").value,
    message : document.getElementById("message").value
  }
  emailjs.send("service_ui89rh4","template_fri5h89",parms).then(alert("email sent Successfully"))
}
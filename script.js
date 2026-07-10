emailjs.init({
    publicKey: "L8D0FlPBOhbwm64ko"
});

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function(e){

e.preventDefault();

status.innerHTML="⏳ Yuborilmoqda...";

emailjs.sendForm(
"service_nwyca3y",
"template_toezrkg",
this
)

.then(function(){
status.innerHTML="✅ Email muvaffaqiyatli yuborildi!";
status.style.color="green";

form.reset();

})

.catch(function(error) {
    console.log(error);
    alert(error.text || error.message || JSON.stringify(error));
});

});
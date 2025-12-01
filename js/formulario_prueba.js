/* ----------------- FORMULARIO PRUEBA ----------------- */
emailjs.init("S0xddOlIPAvVX1aBP"); // <- tu Public Key

const formExamen = document.getElementById("formExamen");
if(formExamen) {
  formExamen.addEventListener("submit", function(e){
    e.preventDefault();
    emailjs.sendForm("service_srah9ow", "template_04chcoq", this)
      .then(() => {
        alert("Examen enviado correctamente. ¡Gracias!");
        this.reset();
      })
      .catch((err) => {
        console.error("EmailJS Examen error:", err);
        alert("Ocurrió un error al enviar el examen.");
      });
  });
}

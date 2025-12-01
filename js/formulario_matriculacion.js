/* ----------------- FORMULARIO INSCRIPCIÓN ----------------- */
emailjs.init("S0xddOlIPAvVX1aBP"); // <- tu Public Key

const formInscripcion = document.getElementById("formInscripcion");
if(formInscripcion) {
  formInscripcion.addEventListener("submit", function(e){
    e.preventDefault();
    emailjs.sendForm("service_qbe1q07", "template_ye9y1fo", this)
      .then(() => {
        alert("Inscripción enviada correctamente. ¡Gracias!");
        this.reset();
      })
      .catch((err) => {
        console.error("EmailJS Inscripción error:", err);
        alert("Ocurrió un error al enviar la inscripción.");
      });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const first = document.getElementById("firstName").value.trim();
    const last = document.getElementById("lastName").value.trim();
    console.log(`Nama Lengkap : ${first} ${last}.`);
    // alert(`Nama Lengkap : ${first} ${last}.`);
  });
});

function showData(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  document.getElementById("result").innerHTML =
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Password: " + password;
}

function showData(event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.querySelector(".form").style.display = "none";

    document.getElementById("result").innerHTML = `
        <h2>Submitted Data</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${password}</p>
    `;
}
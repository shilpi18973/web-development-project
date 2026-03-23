async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:4001/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  alert(data.message);

  if (data.message.includes("Successful")) {
    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.href = "../dashboard.html";
  }
}
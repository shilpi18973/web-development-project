document.getElementById("signupForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name")?.value.trim() || "";
  const email = document.getElementById("email")?.value.trim() || "";
  const password = document.getElementById("password")?.value || "";

  console.log("Frontend Data:", name, email, password); // 👈 DEBUG

  if (!name || !email || !password) {
    alert("All fields required");
    return;
  }

  try {
    const res = await fetch("http://localhost:4001/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    console.log("Response:", data);

    if (res.status === 200) {
      localStorage.setItem("user", JSON.stringify({ email }));
      window.location.href = "../dashboard.html";
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
});
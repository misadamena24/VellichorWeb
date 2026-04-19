document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  const formData = new FormData();
  formData.append("username", username);
  formData.append("password", password);

  fetch("api/login.php", {
    method: "POST",
    body: formData
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        if (data.role === "admin") {
          window.location.href = "pages/admin-dashboard.php";
        } else {
          window.location.href = "pages/member-dashboard.php";
        }
      } else {
        message.textContent = data.message;
      }
    })
    .catch(() => {
      message.textContent = "Something went wrong.";
    });
});

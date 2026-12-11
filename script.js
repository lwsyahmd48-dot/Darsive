document.getElementById("LoginBtn").addEventListener("click", function() {
  alert("الزرار اتداس");
  let name = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (name === "Heba" && pass === "7768") {
    window.location.href = "home.html";
  } else {
    alert("الاسم او كلمة السر غلط");
  }
});
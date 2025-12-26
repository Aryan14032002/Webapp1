const USERS = [
  {
    mobile: "9999999999",
    password: "sm123",
    role: "SM",
    email: "sjha01544@gmail.com"
  },
  {
    mobile: "9289583355",
    password: "sm123",
    role: "SM",
    email: "rakesh15dec14@gmail.com"
  },
  {
    mobile: "9211500564",
    password: "sm123",
    role: "SM",
    email: "umakantsharma727575@gmail.com"
  },
  {
    mobile: "6666666666",
    password: "sm123",
    role: "SM",
    email: "sameer@blueant.co.in"
  },
  {
    mobile: "9667182175",
    password: "sm123",
    role: "SM",
    email: "ydvabhijeet1122@gmail.com"
  },
  {
    mobile: "9217711915",
    password: "sm123",
    role: "SM",
    email: "lucky@blueant.co.in"
  },
  {
    mobile: "959963",
    password: "sm123",
    role: "SM",
    email: "himanshushah1122@gmail.com"
  },
  {
    mobile: "8527236006",
    password: "sm123",
    role: "SM",
    email: "hitesh.sharma25jul@gmail.com"
  }

];

function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

function login() {
  const mobile = document.getElementById("mobile").value.trim();
  const password = document.getElementById("password").value.trim();

  const user = USERS.find(
    u => u.mobile === mobile && u.password === password
  );

  if (!user) {
    alert("Invalid login details");
    return;
  }

  // SAVE SESSION
  sessionStorage.setItem("userEmail", user.email);
  sessionStorage.setItem("userRole", user.role);

  // REDIRECT
  window.location.href = "today.html";
}
function togglePassword() {
  const passwordInput = document.getElementById("password");
  const toggleText = document.querySelector(".show");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleText.innerText = "Hide";
  } else {
    passwordInput.type = "password";
    toggleText.innerText = "Show";
  }
}


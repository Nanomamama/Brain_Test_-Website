// Tabs toggle
document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", (e) => {
    document
      .querySelectorAll(".tab")
      .forEach((x) => x.classList.remove("active"));
    e.currentTarget.classList.add("active");
    const target = e.currentTarget.dataset.target;
    document
      .querySelectorAll("#card > div")
      .forEach((d) => (d.style.display = d.id === target ? "block" : "none"));
  })
);

// Password toggle
document.getElementById("toggleLoginPw").addEventListener("click", () => {
  const ip = document.getElementById("loginPassword");
  const icon = document.querySelector("#toggleLoginPw i");
  if (ip.type === "password") {
    ip.type = "text";
    icon.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    ip.type = "password";
    icon.classList.replace("fa-eye-slash", "fa-eye");
  }
});

document.querySelectorAll(".togglePw").forEach((b) =>
  b.addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.target;
    const ip = document.getElementById(id);
    const icon = e.currentTarget.querySelector("i");
    if (ip.type === "password") {
      ip.type = "text";
      icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      ip.type = "password";
      icon.classList.replace("fa-eye-slash", "fa-eye");
    }
  })
);

// helper validators
function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// Login form handler
document.getElementById("loginForm").addEventListener("submit", function (ev) {
  ev.preventDefault();
  // reset errors
  document.getElementById("loginEmailError").textContent = "";
  document.getElementById("loginPasswordError").textContent = "";
  const email = document.getElementById("loginEmail").value.trim();
  const pw = document.getElementById("loginPassword").value;
  let ok = true;
  if (!isEmail(email)) {
    document.getElementById("loginEmailError").innerHTML =
      '<i class="fas fa-exclamation-circle"></i> รูปแบบอีเมลไม่ถูกต้อง';
    ok = false;
  }
  if (pw.length < 6) {
    document.getElementById("loginPasswordError").innerHTML =
      '<i class="fas fa-exclamation-circle"></i> รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    ok = false;
  }
  if (!ok) return;
  // simulate login
  console.log("login", { email, pw });
  alert("เข้าสู่ระบบเรียบร้อย (ตัวอย่าง)");
  // here you would send fetch() to your backend
});

// Register handler
document
  .getElementById("registerForm")
  .addEventListener("submit", function (ev) {
    ev.preventDefault();
    // clear errors
    [
      "firstName",
      "lastName",
      "regEmail",
      "regPassword",
      "regConfirm",
      "phone",
    ].forEach((id) => {
      const errorEl = document.getElementById(id + "Error");
      if (errorEl) errorEl.textContent = "";
    });

    const first = document.getElementById("firstName").value.trim();
    const last = document.getElementById("lastName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pw = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    const phone = document.getElementById("phone").value.trim();
    let ok = true;

    if (first.length < 1) {
      document.getElementById("firstNameError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> กรุณากรอกชื่อ';
      ok = false;
    }
    if (last.length < 1) {
      document.getElementById("lastNameError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> กรุณากรอกนามสกุล';
      ok = false;
    }
    if (!isEmail(email)) {
      document.getElementById("regEmailError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> อีเมลไม่ถูกต้อง';
      ok = false;
    }
    if (pw.length < 6) {
      document.getElementById("regPasswordError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
      ok = false;
    }
    if (pw !== confirm) {
      document.getElementById("regConfirmError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> รหัสผ่านไม่ตรงกัน';
      ok = false;
    }
    if (phone && !/^0\d{8,9}$/.test(phone.replace(/[^0-9]/g, ""))) {
      document.getElementById("phoneError").innerHTML =
        '<i class="fas fa-exclamation-circle"></i> รูปแบบเบอร์ไม่ถูกต้อง';
      ok = false;
    }
    if (!ok) return;

    // simulate register
    console.log("register", { first, last, email, phone });
    alert("สมัครสมาชิกสำเร็จ (ตัวอย่าง)");
    // switch to login and auto-fill email
    document.querySelector('[data-target="login"]').click();
    document.getElementById("loginEmail").value = email;
  });

// quick link back to login from register
document
  .getElementById("toLogin")
  .addEventListener("click", () =>
    document.querySelector('[data-target="login"]').click()
  );

// Social login buttons
document.querySelectorAll(".social-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const platform = this.classList.contains("google") ? "Google" : "Facebook";
    alert(`เข้าสู่ระบบด้วย ${platform} (ตัวอย่าง)`);
  });
});

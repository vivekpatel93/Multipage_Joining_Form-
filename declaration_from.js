const prevBtn = document.getElementById("prevBtn");
prevBtn.addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "nomination_and_declaration.html"; 
});

const form = document.getElementById("declarationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const employerCode = document.getElementById("employerCode").value.trim();
  const insuranceNo = document.getElementById("insuranceNo").value.trim();
  const insuredName = document.getElementById("insuredName").value.trim();
  const dob = document.getElementById("dob").value;
  const email = document.getElementById("presentEmail").value.trim();
  const pin = document.getElementById("presentPin").value.trim();

  let errorMsg = document.getElementById("errorMsg");

  // Required validation
  if (!employerCode || !insuranceNo || !insuredName || !dob || !email || !pin) {
    errorMsg.style.color = "red";
    errorMsg.innerText = "⚠️ Please fill all required fields!";
    return;
  }

  // PIN validation
  if (!/^\d{6}$/.test(pin)) {
    errorMsg.style.color = "red";
    errorMsg.innerText = "⚠️ Please enter a valid 6-digit PIN.";
    return;
  }

  // Email validation
  if (!/\S+@\S+\.\S+/.test(email)) {
    errorMsg.style.color = "red";
    errorMsg.innerText = "⚠️ Please enter a valid email address.";
    return;
  }

  // Success
  errorMsg.style.color = "green";
  errorMsg.innerText = "✅ Form submitted successfully!";

  // Save to localStorage
  const formData = new FormData(form);
  const obj = {};
  formData.forEach((val, key) => (obj[key] = val));
  localStorage.setItem("declarationForm", JSON.stringify(obj));

  form.reset();

  setTimeout(() => {
    window.location.href = "IMS_format.html";
  }, 1500);
});

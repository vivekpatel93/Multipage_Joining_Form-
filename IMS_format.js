const prevBtn = document.getElementById("prevBtn");
prevBtn.addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "declaration_form.html"; // go back
});

const form = document.getElementById("imsForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let errorMsg = document.getElementById("errorMsg");
  const empName = form.emp_name.value.trim();
  const empCode = form.emp_code.value.trim();
  const doj = form.doj.value;
  const dob = form.dob.value;
  const generalExam = form.general_exam.value.trim();
  const certDate = form.cert_date.value;

  // Validation
  if (!empName || !empCode || !doj || !dob || !generalExam || !certDate) {
    errorMsg.style.color = "red";
    errorMsg.innerText = "⚠️ Please fill all required fields!";
    return;
  }

  // Success
  errorMsg.style.color = "green";
  errorMsg.innerText = "✅ Form submitted successfully!";

  // Save to localStorage
  const formData = new FormData(form);
  const obj = {};
  formData.forEach((val, key) => (obj[key] = val));
  localStorage.setItem("imsForm", JSON.stringify(obj));

  form.reset();

  // Redirect to next page
  setTimeout(() => {
    window.location.href = "fitness_certificate.html";
  }, 1500);
});

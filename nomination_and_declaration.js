const prevBtn = document.getElementById("prevbtn");

prevBtn.addEventListener("click", function (e) {
  e.preventDefault(); // prevent form submit
  window.location.href = "employee_mandate.html"; // change this to your actual previous page
});
// const form=document.getElementById("form");
// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   const obj = {
//     fullName: document.getElementById("fullName").value.trim(),
//     parentOrSpouse: document.getElementById("parentOrSpouse").value.trim(),
//     dob: document.getElementById("dob").value.trim(),
//     sex: document.querySelector("select[name='sex']").value,
//     maritalStatus: document.getElementById("maritalStatus").value,
//     accountNumber: document.getElementById("accountNumber").value.trim(),
//     permanentAddress: document.getElementById("permanentAddress").value.trim(),
//     temporaryAddress: document.getElementById("temporaryAddress").value.trim(),

//     // EPF Nominees
//     epfNominee1NameAddr: document.getElementById("epfNominee1NameAddr").value.trim(),
//     epfNominee1Relation: document.getElementById("epfNominee1Relation").value.trim(),
//     epfNominee1Dob: document.getElementById("epfNominee1Dob").value.trim(),
//     epfNominee1Share: document.getElementById("epfNominee1Share").value.trim(),
//     epfNominee1Guardian: document.getElementById("epfNominee1Guardian").value.trim(),

//     epfNominee2NameAddr: document.getElementById("epfNominee2NameAddr").value.trim(),
//     epfNominee2Relation: document.getElementById("epfNominee2Relation").value.trim(),
//     epfNominee2Dob: document.getElementById("epfNominee2Dob").value.trim(),
//     epfNominee2Share: document.getElementById("epfNominee2Share").value.trim(),
//     epfNominee2Guardian: document.querySelector("textarea[name='epfNominee2Guardian']").value.trim(),

//     epfNominee3NameAddr: document.getElementById("epfNominee3NameAddr").value.trim(),
//     epfNominee3Relation: document.getElementById("epfNominee3Relation").value.trim(),
//     epfNominee3Dob: document.getElementById("epfNominee3Dob").value.trim(),
//     epfNominee3Share: document.getElementById("epfNominee3Share").value.trim(),
//     epfNominee3Guardian: document.getElementById("epfNominee3Guardian").value.trim(),

//     // Employer certificate
//     establishmentDetails: document.getElementById("establishmentDetails").value.trim(),
//   };

//   // Basic validation
// //   if (!obj.fullName || !obj.parentOrSpouse || !obj.dob || !obj.sex || !obj.maritalStatus || !obj.accountNumber) {
// //     alert("⚠️ Please fill all required fields!");
// //     return;
// //   }

// //   // Account number validation
// //   if (!/^\d{6,16}$/.test(obj.accountNumber)) {
// //     alert("⚠️ Account number must be 6–16 digits only!");
// //     return;
// //   }

// //   // At least one nominee required
// //   if (!obj.epfNominee1NameAddr && !obj.epfNominee2NameAddr && !obj.epfNominee3NameAddr) {
// //     alert("⚠️ Please enter at least one EPF nominee!");
// //     return;
// //   }

//   // Save to localStorage
//   localStorage.setItem("nominationFormData", JSON.stringify(obj));
//   alert("✅ Form saved successfully!");

//   // Redirect
//   window.location.href = "declaration_form.html";
// });

const form = document.getElementById("form");
const errorBox = document.getElementById("errorMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  errorBox.innerText = ""; // Clear previous errors
  errorBox.style.color = "red";

  const obj = {
    fullName: document.getElementById("fullName").value.trim(),
    parentOrSpouse: document.getElementById("parentOrSpouse").value.trim(),
    dob: document.getElementById("dob").value.trim(),
    sex: document.querySelector("select[name='sex']").value,
    maritalStatus: document.getElementById("maritalStatus").value,
    accountNumber: document.getElementById("accountNumber").value.trim(),
    permanentAddress: document.getElementById("permanentAddress").value.trim(),
    temporaryAddress: document.getElementById("temporaryAddress").value.trim(),

    // EPF Nominees
    epfNominee1NameAddr: document.getElementById("epfNominee1NameAddr").value.trim(),
    epfNominee1Relation: document.getElementById("epfNominee1Relation").value.trim(),
    epfNominee1Dob: document.getElementById("epfNominee1Dob").value.trim(),
    epfNominee1Share: document.getElementById("epfNominee1Share").value.trim(),
    epfNominee1Guardian: document.getElementById("epfNominee1Guardian").value.trim(),

    epfNominee2NameAddr: document.getElementById("epfNominee2NameAddr").value.trim(),
    epfNominee2Relation: document.getElementById("epfNominee2Relation").value.trim(),
    epfNominee2Dob: document.getElementById("epfNominee2Dob").value.trim(),
    epfNominee2Share: document.getElementById("epfNominee2Share").value.trim(),
    epfNominee2Guardian: document.getElementById("epfNominee2Guardian").value.trim(),

    epfNominee3NameAddr: document.getElementById("epfNominee3NameAddr").value.trim(),
    epfNominee3Relation: document.getElementById("epfNominee3Relation").value.trim(),
    epfNominee3Dob: document.getElementById("epfNominee3Dob").value.trim(),
    epfNominee3Share: document.getElementById("epfNominee3Share").value.trim(),
    epfNominee3Guardian: document.getElementById("epfNominee3Guardian").value.trim(),

    // Employer certificate
    establishmentDetails: document.getElementById("establishmentDetails").value.trim(),
  };

  // ✅ Validation
//   if (!obj.fullName || !obj.parentOrSpouse || !obj.dob || !obj.sex || !obj.maritalStatus || !obj.accountNumber) {
//     errorBox.innerText = "⚠️ Please fill all required fields!";
//     return;
//   }

  // ✅ Account number validation (6–16 digits only)
//   if (!/^\d{6,16}$/.test(obj.accountNumber)) {
//     errorBox.innerText = "⚠️ Account number must be 6–16 digits only!";
//     return;
//   }

  // ✅ At least one nominee required
//   if (!obj.epfNominee1NameAddr && !obj.epfNominee2NameAddr && !obj.epfNominee3NameAddr) {
//     errorBox.innerText = "⚠️ Please enter at least one EPF nominee!";
//     return;
//   }

  // ✅ Save to localStorage
  localStorage.setItem("nominationFormData", JSON.stringify(obj));

  // Success feedback
  errorBox.style.color = "green";
  errorBox.innerText = "✅ Form saved successfully! Redirecting...";


// Previous button logic



  // Redirect after 1.5 sec
  setTimeout(() => {
    window.location.href = "declaration_form.html";
  }, 1500);
});


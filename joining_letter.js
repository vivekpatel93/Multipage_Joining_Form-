// const prevBtn = document.getElementById("prevBtn");

// prevBtn.addEventListener("click", function (e) {
//   e.preventDefault(); // prevent form submit
//   window.location.href = "fitness_certificate.html"; // change this to your actual previous page
// });
// const form=document.getElementById("form-container");
// form.addEventListener("submit",function(e){
//     e.preventDefault();

//     const obj={
//         header1: document.getElementById("header1").value.trim(),
//         header2: document.getElementById("header2").value.trim(),  
//         header3: document.getElementById("header3").value.trim(),
//         date1: document.getElementById("date1").value.trim(),
//         interview_date: document.getElementById("interview_date").value.trim(),
//         date_of_join: document.getElementById("date_of_join").value.trim(),
//         date_of_end: document.getElementById("date_of_end").value.trim(),
       
//     };
//     const file1=document.getElementById("file1").files[0];
//     const file2=document.getElementById("file2").files[0];

//     if(!obj.header1 || !obj.header2 || !obj.header3 || !obj.date1 || !obj.interview_date || !obj.date_of_join || !obj.date_of_end){
//         document.getElementById("errorMsg").style.color = "red";
//         document.getElementById("errorMsg").innerText="⚠️ Please fill all required fields!";
//         return;
//     }
//     // ✅ Handle files
//   if (file1) {
//     obj.file1 = {
//       name: file1.name,
//       size: file1.size + " bytes",
//       type: file1.type,
//     };
//   }
//   if (file2) {
//     obj.file2 = {
//       name: file2.name,
//       size: file2.size + " bytes",
//       type: file2.type,
//     };
//   }

//   // ✅ Convert files to Base64 (optional but useful if you want to store content)
//   function readFileAsBase64(file, key, callback) {
//     const reader = new FileReader();
//     reader.onload = function () {
//       obj[key].base64 = reader.result;
//       callback();
//     };
//     reader.readAsDataURL(file);
//   }

//   // ✅ Store data after file handling
//   function saveData() {
//     localStorage.setItem("appointmentData", JSON.stringify(obj));
//     alert("✅ Data saved successfully!");
//     form.reset();

//   }

//   // If files exist, process asynchronously
//   if (file1 && file2) {
//     readFileAsBase64(file1, "file1", () => {
//       readFileAsBase64(file2, "file2", saveData);
//     });
//   } else if (file1) {
//     readFileAsBase64(file1, "file1", saveData);
//   } else if (file2) {
//     readFileAsBase64(file2, "file2", saveData);
//   } else {
//     saveData();
//   }
// }
// );

// const form = document.getElementById("form-container");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   // 1. Collect all localStorage data
//   let allData = {};
//   for (let i = 0; i < localStorage.length; i++) {
//     let key = localStorage.key(i);
//     let value = localStorage.getItem(key);

//     try {
//       // Try parsing JSON values (since earlier pages store objects as JSON)
//       allData[key] = JSON.parse(value);
//     } catch {
//       // If not JSON, store raw value
//       allData[key] = value;
//     }
//   }

//   // 2. Convert to pretty JSON string
//   let dataStr = JSON.stringify(allData, null, 2);

//   // 3. Create a downloadable file
//   let blob = new Blob([dataStr], { type: "application/json" });
//   let url = URL.createObjectURL(blob);

//   let link = document.createElement("a");
//   link.href = url;
//   link.download = "form_data.json"; // filename
//   link.click();

//   // 4. Cleanup
//   URL.revokeObjectURL(url);

//   // Optional: clear localStorage after download
//   // localStorage.clear();
// });

const prevBtn = document.getElementById("prevBtn");
const form = document.getElementById("form-container");

prevBtn.addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "fitness_certificate.html"; // previous page
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Collect current page data
  const obj = {
    header1: document.getElementById("header1").value.trim(),
    header2: document.getElementById("header2").value.trim(),
    header3: document.getElementById("header3").value.trim(),
    date1: document.getElementById("date1").value.trim(),
    interview_date: document.getElementById("interview_date").value.trim(),
    date_of_join: document.getElementById("date_of_join").value.trim(),
    date_of_end: document.getElementById("date_of_end").value.trim(),
  };

  const file1 = document.getElementById("file1").files[0];
  const file2 = document.getElementById("file2").files[0];

  // ✅ Validation
  if (
    !obj.header1 ||
    !obj.header2 ||
    !obj.header3 ||
    !obj.date1 ||
    !obj.interview_date ||
    !obj.date_of_join ||
    !obj.date_of_end
  ) {
    document.getElementById("errorMsg").style.color = "red";
    document.getElementById("errorMsg").innerText =
      "⚠️ Please fill all required fields!";
    return;
  }

  // ✅ Handle files (optional)
  if (file1) {
    obj.file1 = { name: file1.name, size: file1.size, type: file1.type };
  }
  if (file2) {
    obj.file2 = { name: file2.name, size: file2.size, type: file2.type };
  }

  // Save current page data
  localStorage.setItem("appointmentData", JSON.stringify(obj));

  // ✅ Collect ALL localStorage data
  let allData = {};
  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    try {
      allData[key] = JSON.parse(localStorage.getItem(key));
    } catch {
      allData[key] = localStorage.getItem(key);
    }
  }

  // ✅ Download as JSON file
  let dataStr = JSON.stringify(allData, null, 2);
  let blob = new Blob([dataStr], { type: "application/json" });
  let url = URL.createObjectURL(blob);

  let link = document.createElement("a");
  link.href = url;
  link.download = "form_data.json";
  link.click();

  URL.revokeObjectURL(url);

  document.getElementById("errorMsg").style.color = "green";
  document.getElementById("errorMsg").innerText =
    "✅ Data saved & downloaded successfully!";
  form.reset();
});


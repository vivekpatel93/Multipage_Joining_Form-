const prevBtn = document.getElementById("prevBtn");

prevBtn.addEventListener("click", function (e) {
  e.preventDefault(); // prevent form submit
  window.location.href = "IMS_format.html"; // change this to your actual previous page
});
const form = document.getElementById("form-container");
form.addEventListener("submit",function(e){
    e.preventDefault();

    const obj={
        issue_number: document.getElementById("issue_number").value.trim(),
        issue_date: document.getElementById("issue_date").value.trim(),
        serial_no: document.getElementById("serial_no").value.trim(),
        date: document.getElementById("date").value.trim(),
        name: document.getElementById("name").value.trim(),
        guardian: document.getElementById("guardian").value.trim(),
        address: document.getElementById("address").value.trim(),
        designation: document.getElementById("designation").value.trim(),
        company_name: document.getElementById("company_name").value.trim(),
        age: document.getElementById("age").value.trim(),
        text1: document.getElementById("text1").value.trim(),
        remark1: document.getElementById("remark1").value.trim(),
        remark2: document.getElementById("remark2").value.trim(),
        verification_date: document.getElementById("verification_date").value.trim(),
        end_date: document.getElementById("end_date").value.trim(),
        signature: document.getElementById("signature").value.trim(),
        prepared_by: document.getElementById("prepared_by").value.trim(),
        approved_by: document.getElementById("approved_by").value.trim(),
    }
    if(!obj.issue_number || !obj.issue_date || !obj.serial_no || !obj.date || !obj.name || !obj.guardian || !obj.address
        || !obj.designation || !obj.company_name || !obj.age || !obj.text1 || !obj.remark1 || !obj.remark2 || !obj.verification_date
        || !obj.end_date || !obj.signature || !obj.prepared_by || !obj.approved_by){ 
            document.getElementById("errorMsg").style.color = "red";
            document.getElementById("errorMsg").innerText = "⚠️ Please fill all required fields!";
            return;
        }

        localStorage.setItem("fitnessData",JSON.stringify(obj));
        document.getElementById("errorMsg").style.color="green";
        document.getElementById("errorMsg").innerText="✅ Data saved successfully!";

        form.reset();
        let link=document.createElement("a");
        link.href="http://127.0.0.1:5500/Qsp_project1/joining_letter.html";
        link.click();

});
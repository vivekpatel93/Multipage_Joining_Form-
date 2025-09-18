const prevBtn=document.getElementById("prevBtn");
prevBtn.addEventListener("click", function (e) {
  e.preventDefault(); // prevent form submit
  window.location.href = "employee_contract.html"; // change this to your actual previous page
});

const form=document.getElementById("emp_register");
form.addEventListener("submit",function(e){
e.preventDefault();

const obj={
    employeeName: document.getElementById("employeeName").value.trim(),
    fatherName: document.getElementById("fatherName").value.trim(),
    motherName: document.getElementById("motherName").value.trim(),
    gender: document.getElementById("gender").value.trim(),
    maritalStatus: document.getElementById("maritalStatus").value.trim(),
    dob: document.getElementById("dob").value.trim(),
    religion: document.getElementById("religion").value.trim(),
    qualification: document.getElementById("qualification").value.trim(),
    bloodGroup: document.getElementById("bloodGroup").value.trim(),
    personalEmail: document.getElementById("personalEmail").value.trim(),
    emergencyContactPerson: document.getElementById("emergencyContactPerson").value.trim(),
    emergencyContact: document.getElementById("emergencyContact").value.trim(),
    permanentAddress: document.getElementById("permanentAddress").value.trim(),
    temporaryAddress: document.getElementById("temporaryAddress").value.trim(),
    contactNumber: document.getElementById("contactNumber").value.trim(),
    department: document.getElementById("department").value.trim(),
    designation: document.getElementById("designation").value.trim(),
    workLocation: document.getElementById("workLocation").value.trim(),
    totalExperience: document.getElementById("totalExperience").value.trim(),
    prevCompanyLoc: document.getElementById("prevCompanyLoc").value.trim(),
    exitUANNumber: document.getElementById("exitUANNumber").value.trim(),
    exitESICNumber: document.getElementById("exitESICNumber").value.trim(),
    bankName: document.getElementById("bankName").value.trim(),
    bankAccountNumber: document.getElementById("bankAccountNumber").value.trim(),
    ifscCode: document.getElementById("ifscCode").value.trim(),
    adharNumber: document.getElementById("adharNumber").value.trim(),
    panNumber: document.getElementById("panNumber").value.trim()
};

if(!obj.employeeName || !obj.fatherName || !obj.motherName || !obj.gender || !obj.maritalStatus 
    || !obj.dob || !obj.religion || !obj.qualification || !obj.bloodGroup || !obj.personalEmail
    || !obj.emergencyContactPerson || !obj.emergencyContact || !obj.permanentAddress
    || !obj.temporaryAddress || !obj.contactNumber || !obj.department || !obj.designation
    || !obj.workLocation || !obj.totalExperience || !obj.prevCompanyLoc
    || !obj.exitUANNumber || !obj.exitESICNumber || !obj.bankName || !obj.bankAccountNumber
    || !obj.ifscCode || !obj.adharNumber || !obj.panNumber)
    {
    document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Please fill all required fields!";
        return;
    }
    if(!/^\d{10}$/.test(obj.contactNumber)){
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Enter a valid 10-digit phone number!";
        return;

    }
    localStorage.setItem("employeeRegisterData",JSON.stringify(obj));
    document.getElementById("errorMsg").style.color="green";
    document.getElementById("errorMsg").innerText="✅ Data saved successfully!";

    

    form.reset();
    let link=document.createElement("a");
    link.href="http://127.0.0.1:5500/Qsp_project1/employee_mandate.html";
    link.click();
}
);
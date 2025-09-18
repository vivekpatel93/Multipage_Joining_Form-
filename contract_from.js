const form=document.getElementById("contract_form");
form.addEventListener("submit",function(e){
    e.preventDefault(); // prevent from reloading behaviour

    const obj={
        fullName: document.getElementById("fullName").value.trim(),
        fatherName: document.getElementById("fatherName").value.trim(),
        presentAddress: document.getElementById("presentAddress").value.trim(),
        permanentAddress: document.getElementById("permanentAddress").value.trim(),
        contactNumber: document.getElementById("contactNumber").value.trim(),
        highestEducation: document.getElementById("highestEducation").value.trim(),
        email: document.getElementById("email").value.trim(),
        dob: document.getElementById("dob").value.trim(),
        gender: document.getElementById("gender").value.trim(),
        nationality: document.getElementById("nationality").value.trim(),
        maritalStatus: document.getElementById("maritalStatus").value.trim(),
    };
    if(!obj.fullName || !obj.fatherName || !obj.presentAddress || !obj.permanentAddress || !obj.contactNumber || !obj.highestEducation || !obj.email || !obj.dob || !obj.gender || !obj.nationality || !obj.maritalStatus){
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Please fill all required fields!";
        return;
    }
    if(!/^\d{10}$/.test(obj.contactNumber)){
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Enter a valid 10-digit phone number!";
        return;
    }
    localStorage.setItem("employeeContractData",JSON.stringify(obj));
    document.getElementById("errorMsg").style.color="green";
    document.getElementById("errorMsg").innerText="✅ Data saved successfully!";

    
    form.reset();
    let link = document.createElement("a");
      link.href = "http://127.0.0.1:5500/Qsp_project1/employee_registration.html";
      link.click();
}
);
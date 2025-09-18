const prevBtn=document.getElementById("prevBtn");
prevBtn.addEventListener("click", function (e) {
  e.preventDefault(); // prevent form submit
  window.location.href = "employee_registration.html"; // change this to your actual previous page
});
const form = document.getElementById("emp_mandate_form");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const obj = {
        beneficiaryName: document.getElementById("beneficiaryName").value.trim(),
        beneficiaryBankName: document.getElementById("beneficiaryBankName").value.trim(),
        branchLocation: document.getElementById("branchLocation").value.trim(),
        accountType: document.getElementById("accountType").value.trim(),
        accountNumber: document.getElementById("accountNumber").value.trim(),
        ifscCode: document.getElementById("ifscCode").value.trim(),
        mobileNumber: document.getElementById("mobileNumber").value.trim(),
        email: document.getElementById("email").value.trim(),
        bankCertificateName: document.getElementById("bankCertificateName").value.trim(),
        bankAccountNumber: document.getElementById("bankAccountNumber").value.trim(),
        bankCertificateDate: document.getElementById("bankCertificateDate").value.trim(),
        bankOfficialName: document.getElementById("bankOfficialName").value.trim(),
        bankOfficialDesignation: document.getElementById("bankOfficialDesignation").value.trim(),
        empCode4: document.getElementById("empCode4").value.trim(),
        empCode6: document.getElementById("empCode6").value.trim(),
        divisionCode: document.getElementById("divisionCode").value.trim(),
        officeDate: document.getElementById("officeDate").value.trim(),
    };
    if (!obj.beneficiaryName || !obj.beneficiaryBankName || !obj.branchLocation || !obj.accountType || !obj.accountNumber
        || !obj.ifscCode || !obj.mobileNumber || !obj.email || !obj.bankCertificateName || !obj.bankAccountNumber
        || !obj.bankCertificateDate || !obj.bankOfficialName || !obj.bankOfficialDesignation || !obj.empCode4 || !obj.empCode6
        || !obj.divisionCode || !obj.officeDate) {
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Please fill all required fields!";
        return;
    }

    if (!/^\d{10}$/.test(obj.mobileNumber)) {
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Enter a valid 10-digit phone number!";
        return;

    }
    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(obj.email)) {
        document.getElementById("errorMsg").style.color = "red";
        document.getElementById("errorMsg").innerText = "⚠️ Enter a valid Email ID!";
        return;
    }
    // if (!/^[A-Z]{4}0[0-9]{6}$/.test(obj.ifscCode.toUpperCase())) {
    //     document.getElementById("errorMsg").style.color = "red";
    //     document.getElementById("errorMsg").innerText = "⚠️ Enter a valid IFSC Code (e.g., SBIN0001234)!";
    //     return;
    // }

    localStorage.setItem("employeeMandateData",JSON.stringify(obj));
    document.getElementById("errorMsg").style.color="green";
    document.getElementById("errorMsg").innerText=" ✅ Data saved successfully!";

    form.reset();
    let link=document.createElement("a");
    link.href="http://127.0.0.1:5500/Qsp_project1/nomination_and_declaration.html";
    link.click();
    
}
)
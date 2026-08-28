document.getElementById("addStudentButton").addEventListener("click", function () {

    // Get values from input fields
    const idNumber = document.getElementById("idNumber").value;
    const firstName = document.getElementById("firstName").value;
    const middleName = document.getElementById("middleName").value;
    const lastName = document.getElementById("lastName").value;

    // Check if all fields are filled
    if (idNumber === "" || firstName === "" || middleName === "" || lastName === "") {
        alert("Please fill in all fields.");
        return;
    }

    // Get the student table
    const tableContent = document.getElementById("table-content");

    // Create a new row
    const row = document.createElement("tr");

    // Add student information to the row
    row.innerHTML = `
        <td>${idNumber}</td>
        <td>${firstName}</td>
        <td>${middleName}</td>
        <td>${lastName}</td>
    `;

    // Add the row to the table
    tableContent.appendChild(row);

    // Clear the input fields
    document.getElementById("studentForm").reset();

});
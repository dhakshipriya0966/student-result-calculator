function calculateResult() {

    // Get student details
    let name = document.getElementById("studentName").value;
    let rollNumber = document.getElementById("rollNumber").value;

    // Get marks
    let maths = Number(document.getElementById("maths").value);
    let physics = Number(document.getElementById("physics").value);
    let chemistry = Number(document.getElementById("chemistry").value);
    let english = Number(document.getElementById("english").value);
    let computer = Number(document.getElementById("computer").value);
    let electronics = Number(document.getElementById("electronics").value);

    // Check student details
    if (name === "" || rollNumber === "") {
        alert("Please enter student name and roll number.");
        return;
    }

    // Store marks
    let marks = [
        maths,
        physics,
        chemistry,
        english,
        computer,
        electronics
    ];

    // Check marks
    for (let mark of marks) {

        if (mark < 0 || mark > 100 || isNaN(mark)) {
            alert("Please enter valid marks between 0 and 100.");
            return;
        }

    }

    // Calculate total
    let total =
        maths +
        physics +
        chemistry +
        english +
        computer +
        electronics;

    // Calculate percentage
    let percentage = (total / 600) * 100;

    // Find grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Check pass or fail
    let result;

    if (marks.every(mark => mark >= 35)) {
        result = "PASS";
    }
    else {
        result = "FAIL";
    }

    // Display result
    document.getElementById("result").style.display = "block";

    document.getElementById("result").innerHTML = `

        <h2>Student Result</h2>

        <div class="result-info">

            <p><strong>Name:</strong> ${name}</p>

            <p><strong>Roll Number:</strong> ${rollNumber}</p>

            <p><strong>Total Marks:</strong> ${total} / 600</p>

            <p><strong>Percentage:</strong>
                ${percentage.toFixed(2)}%
            </p>

            <p><strong>Grade:</strong> ${grade}</p>

            <p><strong>Final Result:</strong>
                <span class="${result === "PASS" ? "pass" : "fail"}">
                    ${result}
                </span>
            </p>

        </div>

        <div class="subject-result">

            <h3>Subject-wise Result</h3>

            <p>Mathematics: ${maths} -
                ${maths >= 35 ? "PASS" : "FAIL"}
            </p>

            <p>Physics: ${physics} -
                ${physics >= 35 ? "PASS" : "FAIL"}
            </p>

            <p>Chemistry: ${chemistry} -
                ${chemistry >= 35 ? "PASS" : "FAIL"}
            </p>

            <p>English: ${english} -
                ${english >= 35 ? "PASS" : "FAIL"}
            </p>

            <p>Computer Science: ${computer} -
                ${computer >= 35 ? "PASS" : "FAIL"}
            </p>

            <p>Electronics: ${electronics} -
                ${electronics >= 35 ? "PASS" : "FAIL"}
            </p>

        </div>

        <button class="print-button" onclick="window.print()">
            Print Result
        </button>

    `;
}


function resetResult() {

    // Clear all input fields
    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";

    document.getElementById("maths").value = "";
    document.getElementById("physics").value = "";
    document.getElementById("chemistry").value = "";
    document.getElementById("english").value = "";
    document.getElementById("computer").value = "";
    document.getElementById("electronics").value = "";

    // Hide result
    document.getElementById("result").style.display = "none";

    document.getElementById("result").innerHTML = "";
}
document.getElementById("generate").addEventListener("click", function() {
  const grade = document.getElementById("grade").value;
  const subject = document.getElementById("subject").value;
  const output = document.getElementById("output");

  if (grade && subject) {
    output.textContent = `Generating ${subject} lessons for ${grade}...`;
  } else {
    output.textContent = "Please select both grade and subject.";
  }
});
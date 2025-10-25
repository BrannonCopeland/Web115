document.querySelector("form").addEventListener("submit", function(event) {
  var input = document.querySelector("input").value;
  var pattern = /^[a-z0-9]+$/i;
  if (!pattern.test(input)) {
    alert("Error: Please enter only alphanumeric characters.");
    event.preventDefault();
  } else {
    alert("Form submitted successfully!");
  }
});

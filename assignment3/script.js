function calculateArea() {
  let l = document.getElementById("length");
  let w = document.getElementById("width");
  let error = document.getElementById("error");
  let result = document.getElementById("result");

  error.innerText = "";
  result.innerText = "";

  if (l.value.trim() === "" || isNaN(l.value) || l.value <= 0) {
    error.innerText = "Please enter a valid length greater than 0.";
    l.focus();
    return;
  }

  if (w.value.trim() === "" || isNaN(w.value) || w.value <= 0) {
    error.innerText = "Please enter a valid width greater than 0.";
    w.focus();
    return;
  }

  result.innerText = "Area = " + (l.value * w.value);
}
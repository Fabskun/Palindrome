let input = document.getElementById("text-input");

function showMessage() {
  let valor = input.value;

  if (valor != "") {
    isPalidrome(valor);
    cleanedInput();
  } else {
    alert("Debes Ingresar una palabra");
  }
}

function isPalidrome(n) {
  let i = 0,
    j = n.length - 1;

  let palidrome = true;

  while (i < j) {
    if (n[i] != n[j]) {
      palidrome = false;
      break;
    }
    i++;
    j--;
  }

  if (palidrome) {
    document.getElementById("result").innerHTML = `${input.value} is palindrome`;
    } else {
    document.getElementById("result").innerHTML = `${input.value} is not palindrome`;
  }
}

function cleanedInput() {
  document.getElementById("text-input").value = "";
}

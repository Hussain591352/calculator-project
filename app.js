



     const display = document.getElementById("display");

     // Handle button clicks
     function Click(value) {
     if (value === "AC") {
     display.value = "0";
    return;
 }

     if (display.value === "Error") {
     display.value = "";
    }

     if (display.value === "0" && !isNaN(value)) {
     display.value = value;
     } else {  
     display.value += value;
    }
   }

    // Delete last character
    function DeleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") display.value = "0";
  }

    // Calculate result
    function Calculate() {
    try {
    let expression = display.value.replace('%', '/100');
    display.value = eval(expression);
    } catch (e) {
    display.value = "Error";
  }
  }

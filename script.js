function greetUser() {

    // Get the name entered by the user
    let name = document.getElementById("username").value;

    // Display the greeting
    document.getElementById("greeting").innerText = "Hello, " + name + "!";

}

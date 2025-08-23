function closeOverlay() {
    let email = document.getElementById("userEmail").value;
    if (email.trim() === "") {
        alert("Please enter your email.");
        return;
    }
    document.getElementById("emailOverlay").classList.add("hidden");
    setTimeout(() => {
        document.getElementById("emailOverlay").style.display = "none";
    }, 500);
}
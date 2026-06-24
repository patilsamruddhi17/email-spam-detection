function checkSpam() {
    const emailText = document.getElementById("emailInput").value;

    fetch('/predict', {
        method: 'POST',
        body: new URLSearchParams({ email: emailText }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText = data.result;
    });
}

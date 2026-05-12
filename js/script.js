document.getElementById("PasswordButton").addEventListener("click", function() {
    const Input = document.getElementById("PasswordInput").value;
    let password = Number(Input);
    console.log("Password: ", password);
    let prime = PrimeChecker(password);
    console.log("PrimeFound:", prime);
});

function PrimeGenerator(BaseNumber) {
    return BaseNumber * 2 + 1;
}

function PrimeChecker(PossiblePrime) {
    while (true) {
        let isPrime = true;
        for (let i = 2; i * i <= PossiblePrime; i++) {
            if (PossiblePrime % i === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            return PossiblePrime;
        }
        PossiblePrime += 2;
    }
}
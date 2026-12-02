function primeno(a) {
    let n = false;

    if (a < 2) {
        n = true;
        console.log("Not a prime number");
        return;
    }

    for (let i = 2; i * i <= a; i++) {
        if (a % i == 0) {
            n = true;
            console.log("Not a prime number");
            break;
        }
    }

    if (n === false) {
        console.log("prime number");
    }
}
primeno(5);

for (var i = 1; i <= 10; i++) {
    console.log(i);
}


for (var i = 10; i >= 1; i--) {
    console.log(i);
}


for (var i = 5; i <= 15; i++) {
    console.log(i);
}

for (var i = 0; i <= 20; i++) {
    console.log(i);
}


for (var i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

for (var i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

for (var i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}

var Sum = 0;

for (var i = 1; i <= 10; i++) {
    sum = sum + i;
}

console.log("Sum =", sum);

var sum = 0;

for (var i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        sum = sum + i;
    }
}

console.log("Sum of even numbers =", sum);

for (var i = 1; i <= 10; i++) {
    console.log(i * i);
}


for (var i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}

for (var i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}

var num = prompt("Enter a number");

for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

var count = 0;

for (var i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        count++;
    }
}

console.log("Total even numbers =", count);

var Count = 0;

for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        count++;
    }
}

console.log("Numbers divisible by 3 =", count);
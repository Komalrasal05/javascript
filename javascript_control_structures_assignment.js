// JavaScript Control Structures Assignment (20 programs)
// Run with: node javascript_control_structures_assignment.js

const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (question) => new Promise((resolve) => rl.question(question, resolve));

async function getNumber(question) {
  while (true) {
    const value = Number(await ask(question));
    if (Number.isFinite(value)) return value;
    console.log("Please enter a valid number.");
  }
}

async function main() {
  console.log("\nJAVASCRIPT CONTROL STRUCTURES - ASSIGNMENT MENU");
  console.log(" 1. Number checker\n 2. Multiplication table\n 3. Number guessing game\n 4. Print even numbers\n 5. Sum of digits\n 6. FizzBuzz\n 7. Prime number checker\n 8. Star pattern\n 9. Largest of three numbers\n10. Palindrome checker\n11. Count vowels and consonants\n12. Reverse a number\n13. Sum of odd and even numbers\n14. Factorial using while loop\n15. Average of N numbers\n16. Leap year checker\n17. Find divisors\n18. Fibonacci sequence\n19. Armstrong number checker\n20. Number pyramid\n 0. Exit");

  const choice = Math.trunc(await getNumber("\nChoose an assignment (0-20): "));
  let n, i;

  switch (choice) {
    case 0:
      console.log("Goodbye!");
      break;
    case 1:
      n = await getNumber("Enter a number: ");
      if (n > 0) console.log("The number is positive");
      else if (n < 0) console.log("The number is negative");
      else console.log("The number is zero");
      break;
    case 2:
      n = await getNumber("Enter a number: ");
      for (i = 1; i <= 10; i++) console.log(`${n} x ${i} = ${n * i}`);
      break;
    case 3: {
      const secret = Math.floor(Math.random() * 10) + 1;
      let guess;
      do {
        guess = await getNumber("Guess the number (1-10): ");
        if (guess < secret) console.log("Too low! Try again.");
        else if (guess > secret) console.log("Too high! Try again.");
        else console.log("Correct! You guessed the number.");
      } while (guess !== secret);
      break;
    }
    case 4:
      n = Math.trunc(await getNumber("Print even numbers up to: "));
      for (i = 2; i <= n; i += 2) console.log(i);
      break;
    case 5: {
      const digits = String(Math.abs(Math.trunc(await getNumber("Enter a whole number: "))));
      let sum = 0;
      for (const digit of digits) sum += Number(digit);
      console.log("Sum of digits:", sum);
      break;
    }
    case 6:
      for (i = 1; i <= 100; i++) {
        if (i % 15 === 0) console.log("FizzBuzz");
        else if (i % 3 === 0) console.log("Fizz");
        else if (i % 5 === 0) console.log("Buzz");
        else console.log(i);
      }
      break;
    case 7: {
      n = Math.trunc(await getNumber("Enter a whole number: "));
      let prime = n >= 2;
      for (i = 2; i <= Math.sqrt(n) && prime; i++) if (n % i === 0) prime = false;
      console.log(prime ? "The number is prime" : "The number is not prime");
      break;
    }
    case 8:
      n = Math.trunc(await getNumber("Enter number of rows: "));
      for (i = 1; i <= n; i++) console.log("*".repeat(i));
      break;
    case 9: {
      const a = await getNumber("Enter first number: ");
      const b = await getNumber("Enter second number: ");
      const c = await getNumber("Enter third number: ");
      console.log("Largest number:", Math.max(a, b, c));
      break;
    }
    case 10: {
      const original = await ask("Enter a word or number: ");
      const clean = original.toLowerCase().replace(/[^a-z0-9]/g, "");
      console.log(clean === [...clean].reverse().join("") ? "Palindrome" : "Not a palindrome");
      break;
    }
    case 11: {
      const phrase = await ask("Enter a word or sentence: ");
      let vowels = 0, consonants = 0;
      for (const char of phrase.toLowerCase()) {
        if (/[a-z]/.test(char)) {
          if ("aeiou".includes(char)) vowels++;
          else consonants++;
        }
      }
      console.log("Vowels:", vowels, "| Consonants:", consonants);
      break;
    }
    case 12: {
      const value = Math.trunc(await getNumber("Enter a whole number: "));
      const sign = value < 0 ? "-" : "";
      console.log("Reversed number:", sign + [...String(Math.abs(value))].reverse().join(""));
      break;
    }
    case 13: {
      n = Math.trunc(await getNumber("Enter the limit: "));
      let evenSum = 0, oddSum = 0;
      for (i = 1; i <= n; i++) {
        if (i % 2 === 0) evenSum += i;
        else oddSum += i;
      }
      console.log("Sum of even numbers:", evenSum);
      console.log("Sum of odd numbers:", oddSum);
      break;
    }
    case 14: {
      n = Math.trunc(await getNumber("Enter a non-negative whole number: "));
      if (n < 0) { console.log("Please enter a non-negative number."); break; }
      let factorial = 1, count = 1;
      while (count <= n) { factorial *= count; count++; }
      console.log(`${n}! = ${factorial}`);
      break;
    }
    case 15: {
      n = Math.trunc(await getNumber("How many numbers? "));
      if (n <= 0) { console.log("Enter a count greater than zero."); break; }
      let total = 0;
      for (i = 1; i <= n; i++) total += await getNumber(`Enter number ${i}: `);
      console.log("Average:", total / n);
      break;
    }
    case 16: {
      const year = Math.trunc(await getNumber("Enter a year: "));
      const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      console.log(leap ? "Leap year" : "Not a leap year");
      break;
    }
    case 17:
      n = Math.trunc(await getNumber("Enter a positive whole number: "));
      if (n < 1) { console.log("Please enter a number greater than zero."); break; }
      let divisors = [];
      for (i = 1; i <= n; i++) if (n % i === 0) divisors.push(i);
      console.log("Divisors:", divisors.join(", "));
      break;
    case 18: {
      n = Math.trunc(await getNumber("How many Fibonacci terms? "));
      let first = 0, second = 1, sequence = [];
      for (i = 0; i < n; i++) {
        sequence.push(first);
        [first, second] = [second, first + second];
      }
      console.log("Fibonacci sequence:", sequence.join(", "));
      break;
    }
    case 19: {
      n = Math.trunc(await getNumber("Enter a non-negative whole number: "));
      if (n < 0) { console.log("Please enter a non-negative number."); break; }
      const digits = String(n).split("");
      const power = digits.length;
      const sum = digits.reduce((total, digit) => total + Number(digit) ** power, 0);
      console.log(sum === n ? "Armstrong number" : "Not an Armstrong number");
      break;
    }
    case 20:
      n = Math.trunc(await getNumber("Enter number of rows: "));
      for (i = 1; i <= n; i++) {
        const spaces = " ".repeat(n - i);
        const row = Array.from({ length: i }, (_, index) => index + 1).join(" ");
        console.log(spaces + row);
      }
      break;
    default:
      console.log("Please choose a number from 0 to 20.");
  }
}

main()
  .catch((error) => console.log("Something went wrong:", error.message))
  .finally(() => rl.close());

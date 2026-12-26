
// 1. GST Calculation
function calculateGST(amount, gstRate) {
    let gst = amount * gstRate / 100;
    return {
        originalAmount: amount,
        gstAmount: gst,
        totalAmount: amount + gst
    };
}

// 2. Grade Calculation
function calculateGrade(marks) {
    if (marks < 0 || marks > 100) {
        return "Invalid Marks";
    } else if (marks >= 90) {
        return "A+ Grade";
    } else if (marks >= 80) {
        return "A Grade";
    } else if (marks >= 70) {
        return "B Grade";
    } else if (marks >= 60) {
        return "C Grade";
    } else if (marks >= 50) {
        return "D Grade";
    } else {
        return "Fail";
    }
}

// 3. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 4. Check Palindrome
function checkPalindrome(str) {
    let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    let reversed = cleaned.split("").reverse().join("");

    return cleaned === reversed;
}

// 5. Count Vowels
function countVowels(str) {
    let matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}

// Testing the functions
console.log("GST:", calculateGST(1000, 18));
console.log("Grade:", calculateGrade(85));
console.log("Reverse:", reverseString("JavaScript"));
console.log("Palindrome:", checkPalindrome("Madam"));
console.log("Vowels:", countVowels("Education"));

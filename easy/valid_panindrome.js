//Difficulty: Easy

/*
 * Question:
Given a string s, return true if it is a palindrome, otherwise return false.

A palindrome is a string that reads the same forward and backward. It is also case-insensitive and ignores all non-alphanumeric characters.

Note: Alphanumeric characters consist of letters (A-Z, a-z) and numbers (0-9).

Example 1:

Input: s = "Was it a car or a cat I saw?"

Output: true
Explanation: After considering only alphanumerical characters we have "wasitacaroracatisaw", which is a palindrome.

Example 2:

Input: s = "tab a cat"

Output: false
Explanation: "tabacat" is not a palindrome.

Constraints:

1 <= s.length <= 1000
s is made up of only printable ASCII characters.



 * 
 */

/** Solution */
class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  isPalindrome(s) {
    if (!s) return false;

    //Step 1: Remove whitespaces and special characters.
    let newS = s
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .replace(/\s+/g, "")
      .toLowerCase();

    //Step 2: Determine length of string and dividing index
    let n = newS.length;
    //If the length is odd, divider = centerIndex. If length is even, divider points to the first element of the second part
    let divider = Math.floor(n / 2);

    // Step 3: Get strings you want to compare. Note: firstHalf will always be <= second half.
    let firstHalf = newS.slice(0, divider);
    let secondHalf =
      n % 2 === 0 ? newS.slice(divider, n) : newS.slice(divider + 1, n);
    console.log(firstHalf, secondHalf);

    //Step4: Compare to find Palindrome
    let computationLength = firstHalf.length - 1;
    for (let i = 0; i <= computationLength; i++) {
      if (firstHalf[i] != secondHalf[computationLength - i]) return false;
    }

    return true;
  }
}

//Difficulty: Easy

/*
 * Question:
Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.

An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different.

Example 1:

Input: s = "racecar", t = "carrace"

Output: true
Example 2:

Input: s = "jar", t = "jam"

Output: false
Constraints:

1 <= s.length, t.length <= 5 * 10^4
s and t consist of lowercase English letters.

 * 
 */

/** Solution */
class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s, t) {
    let newS = s.split("");
    let newT = t.split("");

    newS.sort();
    newT.sort();

    newS = newS.join("");
    newT = newT.join("");

    if (newS === newT) return true;
    else return false;
  }
}

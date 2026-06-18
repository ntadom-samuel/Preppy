//Difficulty: Medium

/*
 * Question:
Given an array of strings strs, group all anagrams together into sublists. You may return the output in any order.

An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different.

Example 1:

Input: strs = ["act","pots","tops","cat","stop","hat"]

Output: [["hat"],["act", "cat"],["stop", "pots", "tops"]]
Example 2:

Input: strs = ["x"]

Output: [["x"]]
Example 3:

Input: strs = [""]

Output: [[""]]
Constraints:

1 <= strs.length <= 1000.
0 <= strs[i].length <= 100
strs[i] is made up of lowercase English letters.


 * 
 */

/** Solution */
class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs) {
    const main_arr = [];
    let unique = new Set();
    for (const value of strs) {
      const sorted_value = this.returnSortedString(value);
      if (unique.has(sorted_value)) continue;
      else {
        const result_list = this.findSubLists(value, ...strs);

        if (!result_list || result_list.length === 0) continue;
        main_arr.push(result_list);
        unique.add(sorted_value);
      }
    }

    return main_arr;
  }

  findSubLists(target, ...arr) {
    const temp_arr = [];
    for (const val of arr) {
      if (this.returnSortedString(target) === this.returnSortedString(val))
        temp_arr.push(val);
    }

    return temp_arr;
  }

  returnSortedString(str) {
    let newS = str.split("");
    newS.sort();
    return newS.join("");
  }
}

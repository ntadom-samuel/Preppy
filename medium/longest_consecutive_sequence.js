//Difficulty: Medium

/*
 * Question:
Given an array of integers nums, return the length of the longest consecutive sequence of elements that can be formed.

A consecutive sequence is a sequence of elements in which each element is exactly 1 greater than the previous element. The elements do not have to be consecutive in the original array.

You must write an algorithm that runs in O(n) time.

Example 1:

Input: nums = [2,20,4,10,3,4,5]

Output: 4
Explanation: The longest consecutive sequence is [2, 3, 4, 5].

Example 2:

Input: nums = [0,3,2,5,4,6,1,1]

Output: 7
Constraints:

0 <= nums.length <= 1000
-10^9 <= nums[i] <= 10^9



 * 
 */

/** Solution */
class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutive(nums) {
    nums.sort((a, b) => a - b);
    const new_map = new Map();
    let max_sequence = 0;

    if (nums.length === 1) return 1;

    let key = 0;
    for (let index = 1; index < nums.length; index++) {
      const difference = nums[index] - nums[index - 1];

      if (difference > 1) {
        key = index;
        continue;
      }

      if (new_map.has(key)) {
        const additions = new_map.get(key);
        //Note: a sety can only add 1 element at a time. If that element already exists, the set will ignore it
        additions.add(nums[index - 1]);
        additions.add(nums[index]);
        new_map.set(key, additions);
        // console.log(new_map);
      } else {
        const new_collection = new Set([nums[index - 1], nums[index]]);
        new_map.set(key, new_collection);
        // console.log(new_map);
      }
    }

    // console.log(new_map.entries()); -- output: { [ 0, Set(4) { 2, 3, 4, 5 } ] }
    for (const [key, value] of new_map.entries()) {
      // const l = value.length; -- doesn't work. Sets use ".size"
      const l = value.size;

      if (l > max_sequence) max_sequence = l;
    }

    return max_sequence;
  }
}

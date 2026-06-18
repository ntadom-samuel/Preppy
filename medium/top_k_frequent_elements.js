//Difficulty: Medium

/*
 * Question:
Given an integer array nums and an integer k, return the k most frequent elements within the array.

The test cases are generated such that the answer is always unique.

You may return the output in any order.

Example 1:

Input: nums = [1,2,2,3,3,3], k = 2

Output: [2,3]
Example 2:

Input: nums = [7,7], k = 1

Output: [7]
Constraints:

1 <= nums.length <= 10^4.
-1000 <= nums[i] <= 1000
1 <= k <= number of distinct elements in nums.


 * 
 */

/** Solution */
class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums, k) {
    let store = [];
    let numMap = new Map();

    for (const value of nums) {
      if (numMap.has(value)) numMap.set(value, numMap.get(value) + 1);
      else numMap.set(value, 1);
    }
    const values = [...numMap.values()];

    //Sorting extracted values
    values.sort((a, b) => a - b);

    for (let i = 0; i < k; i++) {
      //Obtaining largest value for comparison
      const selector = values.pop();
      // numMap.entries() => { [ 1, 1 ], [ 2, 2 ], [ 3, 3 ] }
      //Returning the key with the largest number of occurrence on each iteration
      const needed_item = [...numMap.entries()].find(
        ([_, value]) => value === selector,
      )?.[0];

      //Storing found key
      store.push(needed_item);

      //Removing found key
      numMap.delete(needed_item);
    }

    return store;
  }
}

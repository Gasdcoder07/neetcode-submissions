class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        if (nums.length === 0) return 0

        const mySet = new Set(nums)
        let max = 1

        for (const num of nums) {
            if (!mySet.has(num + 1)) {
                let curr = num
                let count = 1
                while(mySet.has(curr - 1)) {
                    count++
                    curr -= 1
                }
                max = (count > max) ? count : max
            }
        }

        return max

    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        
        let myMap = new Map()
        let bucket = Array.from({ length: nums.length + 1 }, () => [])
        let result = []

        for (const num of nums) {
            if (myMap.has(num)) myMap.set(num, myMap.get(num) + 1)
            else myMap.set(num, 1)
        }

        for (const [key, value] of myMap) {
            bucket[value].push(key) 
        }

        for (let i = bucket.length - 1; i >= 0; i--) {
            if (bucket[i].length !== 0) result.push(...bucket[i])
            if (result.length >= k) return result
        }
        
    }
}

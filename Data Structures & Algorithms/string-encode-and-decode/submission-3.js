class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let code = []
        for (const str of strs) {
            code.push(`${str.length}#`)
            code.push(str)
        }

        return code.join("")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = []
        let i = 0

        while(i < str.length) {
            let hashIndex = str.indexOf("#", i)
            let size = Number(str.slice(i, hashIndex))

            result.push(str.slice(hashIndex + 1, hashIndex + size + 1))
            i = hashIndex + size + 1
        }

        return result
    }
}

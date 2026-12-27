class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = []
        let a = 0
        let b = 0

        for (let i = 0; i < tokens.length; i++) {
            if (tokens[i] === "+") {
                b = stack.pop()
                a = stack.pop()
                stack.push(a + b)
            }
            else if (tokens[i] === "-") {
                b = stack.pop()
                a = stack.pop()
                stack.push(a - b)
            }
            else if (tokens[i] === "/") {
                b = stack.pop()
                a = stack.pop()
                stack.push(Math.trunc(a / b))
            }
            else if (tokens[i] === "*") {
                b = stack.pop()
                a = stack.pop()
                stack.push(a * b)
            }
            else stack.push(Number(tokens[i]))
        }

        return stack.pop()
    }
}

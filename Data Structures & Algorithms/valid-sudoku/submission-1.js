class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = Array.from({ length: 9 }, () => new Set())
        const columns = Array.from({ length: 9 }, () => new Set())
        const boxes = Array.from({ length: 9 }, () => new Set())

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[0].length; j++) {
                if (board[i][j] === ".") continue
                let boxIndex = 3 * Math.floor(j/3) + Math.floor(i/3)
                if (
                    rows[i].has(board[i][j]) || 
                    columns[j].has(board[i][j]) || 
                    boxes[boxIndex].has(board[i][j])
                ) return false

                rows[i].add(board[i][j])
                columns[j].add(board[i][j])
                boxes[boxIndex].add(board[i][j])
            }
        }

        return true

    }
}

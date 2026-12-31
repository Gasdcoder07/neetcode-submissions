/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        let fast = head
        let slow = head

        while(fast !== null && fast.next !== null) {
            fast = fast.next.next
            slow = slow.next
        }

        let prev = null
        let temp = slow.next

        while(temp !== null) {
            let next = temp.next
            temp.next = prev
            prev = temp
            temp = next
        }

        slow.next = null

        let first = head
        let second = prev

        while(second !== null) {
            let firstNext = first.next
            let secondNext = second.next
            first.next = second
            second.next = firstNext
            first = firstNext
            second = secondNext
        }

        return head
    }
}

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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        let mpq = new MinPriorityQueue()
        for (let list of lists) {
            if (!list) continue
            let item = list
            while (item) {
                mpq.enqueue(item.val)
                item = item.next
            }
        }
        if (mpq.size() === 0) return null
        const head = new ListNode()
        let curr = head
        while (mpq.size() > 0) {
            const val = mpq.dequeue()
            const node = new ListNode(val)
            curr.next = node
            curr = node
        }
        return head.next
    }
}

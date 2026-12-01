
class Solution {
    findGroup(start, len) {
        let curr = start

        while (len > 0 && curr) {
            curr = curr.next
            len--
        }

        return curr
    }

    reverseKGroup(head, k) {
        const dummy = new ListNode()
        dummy.next = head

        let curr = dummy

        while (true) {
            const end = this.findGroup(curr, k)

            if (!end) break

            const groupTail = curr.next

            this.reverse(curr, end)

            curr = groupTail
        }

        return dummy.next
    }

    reverse(start, end) {
        let prev = end.next
        let curr = start.next
        const groupNext = end.next

        while (curr !== groupNext) {
            const next = curr.next
            curr.next = prev
            prev = curr
            curr = next
        }

        start.next = prev
    }
}

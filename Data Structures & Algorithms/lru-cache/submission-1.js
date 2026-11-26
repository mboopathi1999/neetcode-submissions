class LRUCache {
    /**
     * @param {number} capacity
     */

    constructor(capacity) {
        this.capacity = capacity
        this.hm = new Map()
        this.lru = new Node()
        this.mru = new Node()
        this.lru.next = this.mru;
        this.mru.prev = this.lru;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (this.hm.has(key)) {
            const temp = this.hm.get(key)
            //detach
            temp.prev.next = temp.next
            temp.next.prev = temp.prev
            //attach to end
            const lastNode = this.mru.prev;
            lastNode.next = temp;
            temp.prev = lastNode;
            temp.next = this.mru;
            this.mru.prev = temp;
            return this.hm.get(key).value
        } else {
            return -1
        }
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.hm.has(key)) { //update
            const item = this.hm.get(key)
            item.value = value
            item.prev.next = item.next
            item.next.prev = item.prev
            item.prev = this.mru.prev
            this.mru.prev.next = item
            this.mru.prev = item
            item.next = this.mru
        } else { //add
            const node = new Node(key, value)
            this.hm.set(key, node)
            this.mru.prev.next = node
            node.prev = this.mru.prev
            node.next = this.mru
            this.mru.prev = node
            if (this.hm.size === this.capacity + 1) {
                const temp = this.lru.next.next
                const key = this.lru.next.key
                this.lru.next.next = null
                this.lru.next = temp
                temp.prev = this.lru
                this.hm.delete(key)
            }
        }
    }
}

class Node {
    constructor(key = null, value = null) {
        this.key = key
        this.prev = null
        this.value = value
        this.next = null
    }
}

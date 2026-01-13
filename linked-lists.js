const clog = console.log
clog("Linked Lists")

// Code
class Node {
    constructor(value = null, nextNode = null) {
        this.value = value
        this.nextNode = nextNode
    }
}

class LinkedList {
    constructor() {
        this.head = null
        this.nodeList = null
        this.length = 0 
    }

    append(data) {
        const newNode = new Node(data)
        if (!this.head) {
            this.head = newNode.value
            this.nodeList = newNode
            this.length ++
            return
        }

        let currNode = this.nodeList
        while (currNode.nextNode) {
            currNode = currNode.nextNode
        }
        currNode.nextNode = newNode
        this.length ++
    }

    prepend(data) {
        if (!this.head) {
            this.append(data)
            return
        }

        const newNode = new Node(data, this.nodeList)
        this.head = newNode.value
        this.nodeList = newNode
        this.length ++
    }

    prepend2(data) {
        if (!this.head) {
            this.append(data)
            return
        }

        const newNode = new Node(data)
        const currNode = this.nodeList
        this.head = newNode.value
        newNode.nextNode = this.nodeList
        this.nodeList = newNode
        this.length ++
    }

    size() {
        return this.length
    }

    tail() {
        let currNode = this.nodeList
        if (this.length === 0) {
            return undefined
        }

        while (currNode.nextNode) {
            currNode = currNode.nextNode
        }
        return currNode.value 
    }

    at(index) {
        // PS: 0 represents element at first index.

        let length = this.length
        if (index < 0 || index === length) return undefined

        let currIndex = 0
        let isResultFound = false
        let currNode = this.nodeList
        let result
        while (
            length > 0 && index < length && !isResultFound && 
            currNode || currNode.nextNode 
        ) {

            if(currIndex === index) {
                isResultFound = true
                return result = currNode
            }

            currNode = currNode.nextNode
            currIndex ++
        }
        return result = undefined

    }

    pop () {
        if (this.length < 1) return undefined
        let poppedHead = this.head
        let remainingList = this.at(1)
        this.head = remainingList.value
        this.nodeList = remainingList
        this.length --
        return poppedHead
    }

    contains(value) {
        let currNode = this.nodeList
        while (currNode) {
            if (currNode.value === value) {
                return true
            }
            currNode = currNode.nextNode 
        }
        return false
    }

    findIndex(value) {
        let currNode = this.nodeList
        let currIndex = 0
        while (currNode) {
            if (value === currNode.value) {
                return currIndex
            }
            currNode = currNode.nextNode
            currIndex ++
        }
        return -1
    }

    toString() {
        if(this.length < 1 ) return ""
        let currNode = this.nodeList
        let result = ""
        while (currNode) {
            result += `( ${currNode.value} ) -> `
            currNode = currNode.nextNode 
        }
        return result + "null"
    }

    insertAt(index, ...values) {
        if(index < 0 || index >= this.length) {
            throw new RangeError
        }

        let currNode = this.nodeList
        let linkedRight = this.at(index)
        linkedRight.length = this.length - index
        let currPointer = 0
        let leftTemp = []

        // implementing stack LIFO logic
        while (currNode && currPointer < index) {
            leftTemp.push (new Node(currNode.value))
            currPointer ++
            currNode = currNode.nextNode
        }
        
        values.forEach(i => leftTemp.push( new Node(i) ) )
        this.nodeList = null
        this.head = null

        for (let x = 0; x < leftTemp.length; x++) {
            this.append(leftTemp[x].value)
        }

        this.append(linkedRight)
        this.length = linkedRight.length + leftTemp.length
    }
}


export { Node, LinkedList, clog }
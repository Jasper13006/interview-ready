// 10. *Implement a Linked List*;

// Create the data structure with the corresponding initial functions:

export type Node<T> = {
  next?: Node<T> | undefined;
  value: T;
};

export class LinkedList<T> {
  head: Node<T> | undefined;
  tail: Node<T> | undefined;

  constructor(head?: Node<T>) {
    this.length = 0;
    if (head) {
      this.head = head;
      this.length++;
      this.tail = head;
      while (this.tail.next !== undefined) {
        this.tail = this.tail?.next;
        this.length++;
      }
    }
  }

  push(value: T) {
    let newNode: Node<T> = {
      next: undefined,
      value: value,
    }
    if (this.head === undefined && this.tail === undefined) {
      this.head = newNode;
      this.tail = newNode;
    } else if (this.tail !== undefined) {
      this.tail.next = newNode;
      this.tail = this.tail.next;
    }
    this.length += 1;
  }

  filter() { }

  visit() { }

  remove() { }

  merge() { }

  print() { }

  // extra

  //find(): Node<T> {}
  //get(index: number): Node<T> {}
  //iterator(): LinkedListIterator {}
  length: number;
}

const list = new LinkedList();

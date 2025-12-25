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

  unshift(value: T) {
    let newNode: Node<T> = {
      next: undefined,
      value: value,
    }
    if (this.head === undefined && this.tail === undefined) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length += 1;
  }

  filter(callback: (node: Node<T>, index: number) => boolean): LinkedList<T> {
    let p = this.head;
    let newLinkedList: LinkedList<T> = new LinkedList();
    let index = 0;

    while (p) {
      if (callback(p, index)) {
        newLinkedList.push(p.value);
      }
      p = p.next;
      index++;
    }

    return newLinkedList;
  }


  visit(index: number): Node<T> | undefined {

    let currentNode = this.head
    let p2 = 0
    while (p2 < index) {
      if (!currentNode) break;
      currentNode = currentNode.next
      p2++;
    }
    return currentNode;

  }

  visitSilver(fn: (node: Node<T>, index: number) => boolean | void): LinkedList<T> {
    let p = this.head;
    let index = 0;
    while (p) {
      if (fn(p, index)) {
        break;
      }
      p = p.next;
      index++;
    }
    return this;
  }

  remove() { }

  pop(): Node<T> | undefined {
    // Caso 1: Lista vacía
    if (!this.head) {
      return undefined;
    }

    // Caso 2: Un solo elemento
    if (this.head === this.tail) {
      const returnNode = this.head;
      this.head = undefined;
      this.tail = undefined;
      this.length--;
      return returnNode;
    }

    // Caso 3: Más de un elemento
    let p: Node<T> | undefined = this.head;
    while (p && p.next !== this.tail) {
      p = p.next;
    }

    const returnNode = this.tail;
    if (p) {
      p.next = undefined;
      this.tail = p;
    }
    this.length--;

    return returnNode;
  }
  merge(list: LinkedList<T>) {
    if (!this.tail) {
      return list;
    } else {
      this.tail.next = list.head;
      this.tail = list.tail;
    }
    return this;
  }

  reverse(): LinkedList<T> {
    let prev: Node<T> | undefined = undefined;
    let current = this.head;
    let next: Node<T> | undefined;

    // Invertir los punteros
    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    // Intercambiar head y tail
    const temp = this.head;
    this.head = this.tail;
    this.tail = temp;

    return this;
  }

  print() { }

  // extra

  //find(): Node<T> {}
  //get(index: number): Node<T> {}
  //iterator(): LinkedListIterator {}
  length: number;
}

const list = new LinkedList();

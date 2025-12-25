// 7. *Palindrome*:

// Implement a function to check if a linked list is a palindrome.

import { LinkedList } from "./10_LinkedList";

export type Node<T> = {
  value: T;
  next?: Node<T>;
};

export default function isPalindrome<T>(head: Node<T> | undefined): boolean {
  let l1 = new LinkedList(head);
  let middle = Math.floor(l1.length / 2);

  for (let i = 0; i < middle; i++) {
    let last = l1.length - 1 - i;
    if (l1.visit(last)?.value !== l1.visit(i)?.value) return false;
  }

  return true;

}

// 1. *Remove Dups*:

// Write code to remove duplicates from an unsorted linked list. FOLLOW UP
// How would you solve this problem if a temporary buffer is not allowed?
//
// 1 -> 2 -> 2-> 2 -> 4

import { LinkedList } from "./10_LinkedList";

export type Node<T> = {
  value: T;
  next?: Node<T>;
};

export default function removeDups<T>(head?: Node<T>): Node<T> | undefined {

  let linkedList = new LinkedList(head);

  let set: Set<T> = new Set();

  let result = linkedList.filter((node) => {
    if (set.has(node.value)) {
      return false;

    } else {
      set.add(node.value);
      return true;
    }
  })

  return result.head;
}





export function removeDups2<T>(head?: Node<T>): Node<T> | undefined {
  if (!head) return;

  let p: Node<T> | undefined = head;
  let set: Set<T> = new Set<T>();

  set.add(head.value);

  while (p) {
    let next = p.next;
    if (!next) break;

    if (set.has(next.value)) {
      p.next = next.next;
      continue;
    } else {
      set.add(next.value);

      p = p.next;
    }
  }
  return head;
}
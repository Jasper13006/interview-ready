// 8.  *Intersection*;

// Given two (singly) linked lists, determine if the two lists intersect.
// Return the first intersecting node. Note that the intersection is defined
// based on reference, not value.

import { LinkedList } from "./10_LinkedList";

export type Node<T> = {
  value: T;
  next?: Node<T>;
};

export default function intersection<T>(
  list1: Node<T> | undefined,
  list2: Node<T> | undefined,
): Node<T> | undefined {
  let l1 = new LinkedList(list1);
  let l2 = new LinkedList(list2);
  let p1 = l1.head;
  let p2 = l2.head;

  if (l1.tail !== l2.tail) return undefined
  if (l1.length > l2.length) {
    let indexCondition = l1.length - l2.length;
    p1 = l1.visit(indexCondition)

  } else if (l1.length < l2.length) {
    let indexContion = l2.length - l1.length;
    p2 = l2.visit(indexContion);
  }


  while (p1 && p2) {
    if (p1 === p2) return p1;
    p1 = p1.next;
    p2 = p2.next;

  }
  return;
}

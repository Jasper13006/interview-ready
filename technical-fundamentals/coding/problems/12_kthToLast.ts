// 2.  *Return Kth to Last*:

// Implement an algorithm to find the kth to last element of a singly linked list.

import { LinkedList } from "./10_LinkedList";

export type Node<T> = {
  value: T;
  next?: Node<T>;
};

export default function kthToLast<T>(
  head: Node<T>,
  k: number,
): Node<T> | undefined {

  let list = new LinkedList(head);

  if (k > list.length) return undefined;

  let i = list.length - k;

  let nodeToReturn = list.visit(i);


  return nodeToReturn;
}


export function kthToLastSilver<T>(
  head: Node<T>,
  k: number,
): Node<T> | undefined {

  let list = new LinkedList(head);

  if (k > list.length) return undefined;

  let i = list.length - k;

  let nodeToReturn = list.visit(i);


  return nodeToReturn;
}

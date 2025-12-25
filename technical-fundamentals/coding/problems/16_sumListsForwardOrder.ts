// 6.  Suppose the digits are stored in forward order. Repeat the above problem.

// ```
// EXAMPLE
// Input: (6 -> 1 -> 7) + (2 -> 9 -> 5).Thatis,617 + 295
// Output:9 -> 1 -> 2,Thatis,912.
// ```


123
0
import { LinkedList } from "./10_LinkedList";
export type Node<T> = {
  value: T;
  next?: Node<T>;
};

export default function sumListsForwardOrder(
  list1: Node<number> | undefined,
  list2: Node<number> | undefined,
): Node<number> | undefined {
  if (list1 === undefined) return list2;
  if (list2 === undefined) return list1;
  let l1 = new LinkedList(list1);
  let l2 = new LinkedList(list2);
  let returnList = new LinkedList<number>();

  let carry = 0
  while (l1.tail !== undefined || l2.tail !== undefined) {
    let n1 = l1.pop();
    let n2 = l2.pop();

    let sum = (n1 != undefined ? n1.value : 0) + (n2 != undefined ? n2.value : 0) + carry;
    carry = 0;
    if (sum > 9) {
      carry = 1;
      sum -= 10;
    }
    returnList.unshift(sum);
  }
  if (carry > 0) {
    returnList.unshift(carry);
  }
  return returnList.head;
}

// 3.  URLify:

// Write a method to replace all spaces in a string with '%20'.
// You may assume that the string has sufficient space at the end to hold the additional characters,
// and that you are given the "true" length of the string.

export default function URLify(s1: string): string {
    let splitS = s1.split('');
    for (let i = 0; i < splitS.length; i++) {
        if (splitS[i] === " ") {
            splitS[i] = "%20";
        }
    }
    return splitS.join('');

}
// 2. *Check Permutation*:

// Given two strings, write a method to decide if one is a permutation of the other.

export default function checkPermutations(s1: string, s2: string): boolean {
    if (s1.length !== s2.length) {
        return false;
    }
    if (s1 === s2) {
        return true;
    }

    let charCount: Record<string, number> = {};
    for (let i = 0; i < s1.length; i++) {
        const char = s1[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for (let i = 0; i < s2.length; i++) {
        let char = s2[i];
        if (charCount[char] === undefined) {
            return false;
        }
        charCount[char]--;
        if (charCount[char] < 0) return false;
    }
    for (let char in charCount) {
        if (charCount[char] != 0) return false
    }


    return true;
}

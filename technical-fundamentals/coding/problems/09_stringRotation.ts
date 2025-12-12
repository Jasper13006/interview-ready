// 9. *String Rotation*;

import { isSubstring } from "./__utils__/strings"

// Assume you have a method isSubstring which checks if one word is a substring of another.
// Given two strings, s1 and s2, write code to check if s2 is a rotation of s1 using only one call to isSubstring.
// [e.g., "waterbottle" is a rotation of 'erbottlewat")

export default function stringRotation(s1: string, s2: string): boolean {

    try {
        let s2s2 = s2 + s2;
        return isSubstring(s2s2, s1)
    } catch (e) {
        let rotated = `${s2}`;

        for (let i = 0; i < s2.length; i++) {
            if (rotated === s1) return true;

            rotated.slice(1, rotated.length) + rotated[0];
        }
        return true;
    }

}


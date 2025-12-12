// 6. *String Compression*:

// Implement a method to perform basic string compression using the counts of repeated characters.
// For example, the string aabcccccaaa would become a2blc5a3,
// If the "compressed" string would not become smaller than the original string,
// your method should return the original string.
// You can assume the string has only uppercase and lowercase letters (a - z).

export default function stringCompression(str: string): string {
    //  if(str.length === 0
    let compressedStr = '';
    let currentChar = '';
    let currentCharacterTimes = 0;

    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (char != currentChar) {
            compressedStr += `${currentChar}${currentCharacterTimes < 1 ? '' : currentCharacterTimes}`
            currentCharacterTimes = 1;
            currentChar = char;
        } else {
            currentCharacterTimes += 1
        }
    }


    compressedStr += `${currentChar}${currentCharacterTimes <= 1 ? '' : currentCharacterTimes}`;
    return compressedStr.length < str.length ? compressedStr : str;
}
/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) {
    for (let i = 0; i < t.length; i++) {
        let count1 = 0;
        let count2 = 0;

        for (let j = 0; j < s.length; j++) {
            if (t[i] === s[j]) {
                count1++;
            }
        }

        for (let j = 0; j < t.length; j++) {
            if (t[i] === t[j]) {
                count2++;
            }
        }

        if (count2 > count1) {
            return t[i];
        }
    }
};
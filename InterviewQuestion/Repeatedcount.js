let s = "sdfghjk sdfghj ghjkl tyuio fghjkl";

let map = new Map();
for (let i = 0; i < s.length; i++) {
    let count = 0;
    if (s[i] !== ' ') {
        for (let j = 0; j < s.length; j++) {


            if (s[i] === s[j]) {
                count = count + 1;
            }
        }
        if (map.has(s[i])) {
            continue;
        }
        else {
            map.set(s[i], count)
        }
    }
}

console.log(map.entries())
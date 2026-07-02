const fs = require('fs');
const data = fs.readFileSync('C:\\Users\\Abdallah Gamal\\.gemini\\antigravity\\conversations\\a6fe4383-03e0-4c21-96f9-d296ddca657f.pb');

const searchWords = ['doctype', 'html', 'style', 'class', 'redline'];

for (const word of searchWords) {
  let foundCount = 0;
  for (let i = 0; i < data.length - word.length; i++) {
    let match = true;
    for (let j = 0; j < word.length; j++) {
      const b = data[i+j];
      const c = String.fromCharCode(b).toLowerCase();
      if (c !== word[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      foundCount++;
    }
  }
  console.log(`Word "${word}": found ${foundCount} matches`);
}

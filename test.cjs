const {lessons,options} = require("./lessons");
const assert = require("node:assert/strict");
assert.equal(lessons.Alphabet.map(c => c.answer).join(""), "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
let count=0;
for(const group of Object.values(lessons)) {
  group.forEach((c,i) => {
    count++;
    const choices=options(c,i);
    assert.equal(new Set(choices).size,3);
    assert.ok(choices.includes(c.answer));
    assert.ok(c.line && c.cue && c.scene);
  });
}
console.log(count, "cards checked");

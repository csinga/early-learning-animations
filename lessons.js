"use strict";
const vocabulary = "Apple Bus Cloud Drum Egg Flower Garden Hat Island Jacket Kite Leaf Moon Nest Orange Pencil Quilt Rain Sun Tree Umbrella Violin Whale Xylophone Yo-yo Zebra".split(" ");
function card(title, line, cue, answer, other, scene) {
  return {title, line, cue, answer, other, scene};
}
const lessons = {
  Alphabet: vocabulary.map((word, i) => card(
    "Find the first letter", "Which letter starts this word?", word, word[0],
    [vocabulary[(i+9)%26][0], vocabulary[(i+19)%26][0]], "letters")),
  Morning: [
    card("A new day", "We wake up. What comes next?", "Good morning!", "Get dressed", ["Go to bed","Start dreaming"],"sun"),
    card("Time to pack", "What belongs in a school bag?", "My school bag", "A notebook", ["A bathtub","A sofa"],"bag"),
    card("One last check", "What keeps our feet ready for a walk?", "Let's go!", "Shoes", ["A spoon","A pillow"],"sun")
  ],
  "School bus": [
    card("Waiting together", "The school bus is still moving. What do we do?", "At the stop", "Wait with an adult", ["Run to the door","Walk into the road"],"bus"),
    card("Our ride", "The bus is moving. Where do we stay?", "On the bus", "In our seat", ["In the aisle","On the steps"],"bus"),
    card("At school", "Who tells us when it is time to leave the bus?", "We made it!", "The driver", ["The clouds","Our backpack"],"bus")
  ],
  Street: [
    card("At the curb", "A car is passing. What comes first?", "Stop", "Stay on the sidewalk", ["Chase a ball","Run across"],"street"),
    card("Look together", "Who helps us check for traffic?", "Look", "A trusted adult", ["A toy","A balloon"],"street"),
    card("Stay together", "When it is safe to cross, how do we go?", "Walk", "Walk with our adult", ["Race ahead","Close our eyes"],"street")
  ]
};
function options(item, index) {
  const choices = [item.answer, ...item.other];
  const offset = (index * 2 + 1) % 3;
  return choices.slice(offset).concat(choices.slice(0, offset));
}
if (typeof module !== "undefined") module.exports = {lessons, options};
if (typeof document !== "undefined") {
  const el = id => document.getElementById(id);
  const make = (label, fn) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.addEventListener("click", fn);
    return b;
  };
  let topic = "Alphabet", index = 0;
  function display() {
    const set = lessons[topic], item = set[index];
    el("scene").dataset.mode = item.scene;
    el("cue").textContent = item.cue;
    el("question").textContent = item.line;
    el("title").textContent = item.title;
    el("count").textContent = (index + 1) + " / " + set.length;
    el("feedback").textContent = "";
    el("next").disabled = true;
    el("next").textContent = index + 1 === set.length ? "Play again" : "Next";
    for (const b of el("topics").children) b.setAttribute("aria-pressed", String(b.textContent===topic));
    el("answers").replaceChildren(...options(item, index).map(word => {
      const b = make(word, () => {
        if (word === item.answer) {
          b.className = "right";
          for (const option of el("answers").children) option.disabled = true;
          el("feedback").textContent = topic === "Alphabet" ? word + " is for " + item.cue + "!" : "That's right!";
          el("next").disabled = false;
          el("next").focus();
        } else {
          b.className = "retry";
          el("feedback").textContent = "Let's try another one.";
        }
      });
      return b;
    }));
  }
  for (const name of Object.keys(lessons)) {
    el("topics").append(make(name, () => {topic = name; index = 0; display();}));
  }
  el("next").addEventListener("click", () => {
    index = (index + 1) % lessons[topic].length;
    display();
    el("answers").firstElementChild.focus();
  });
  el("motion").addEventListener("click", () => {
    const paused = document.body.classList.toggle("paused");
    el("motion").textContent = paused ? "Resume motion" : "Pause motion";
  });
  display();
}

const _ = require("lodash");

class MarkovMachine {
  /** build markov machine; read in text.*/

  constructor(text) {
    this.words = text
      .split(/[ \r\n]+/)
      .map((w) => w.replace(/[^a-zA-Z-.!?]/g, ""))
      .filter(Boolean);
    this.starterWords = [];
    this.words.forEach((word, i) => {
      if (
        word.endsWith(".") ||
        word.endsWith("!") ||
        (word.endsWith("?") && this.words[i + 1] && this.words[i + 2])
      ) {
        let bigram = this.words[i + 1] + " " + this.words[i + 2];

        this.starterWords.push(bigram.replace(/[.!?]/g, ""));
      }
    });
    this.chains = {};
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    const words = this.words;

    words.forEach((_, i) => {
      if (i < words.length - 1) {
        const pair = words[i] + " " + words[i + 1];
        const cleanPair = pair.replace(/[.!?]/g, "");
        if (
          words[i].includes(".") ||
          words[i].includes("!") ||
          words[i].includes("?")
        ) {
          return;
        } else if (!this.chains[cleanPair]) {
          this.chains[cleanPair] = [];
        }

        if (
          words[i + 1].endsWith(".") ||
          words[i + 1].endsWith("!") ||
          words[i + 1].endsWith("?")
        ) {
          this.chains[cleanPair].push(null);
        } else if (words[i + 2]) {
          this.chains[cleanPair].push(words[i + 2].replace(/[.!?]/g, ""));
        } else {
          this.chains[pair].push(null);
        }
      }
    });
  }

  /** return random text from chains */

  makeText(numWords = 100) {
    let firstWords =
      this.starterWords.length > 0
        ? this.starterWords[_.random(0, this.starterWords.length - 1)]
        : this.words[_.random(0, this.starterWords.length - 1)];
    let text = `${firstWords}`;
    for (let i = 1; i < numWords / 2; i++) {
      let allWordsInText = text.split(" ");
      let prevWords =
        allWordsInText[allWordsInText.length - 2] +
        " " +
        allWordsInText[allWordsInText.length - 1];
      let nextWord =
        this.chains[prevWords][_.random(0, this.chains[prevWords].length - 1)];

      const allKeysStartingWithNextWord = [];

      for (let key of Object.keys(this.chains)) {
        if (nextWord && key.startsWith(nextWord)) {
          allKeysStartingWithNextWord.push(key);
        }
      }

      const nextPair =
        allKeysStartingWithNextWord[
          _.random(0, allKeysStartingWithNextWord.length - 1)
        ];
      if (!nextPair) {
        text += ` ${
          this.starterWords[_.random(0, this.starterWords.length - 1)]
        }`;
      } else {
        text += ` ${nextPair}`;
      }
    }
    return text + ".";
  }
}

module.exports = MarkovMachine;

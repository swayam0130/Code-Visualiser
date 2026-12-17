const { hashmapSteps } = require("../../client/src/algorithms/hashmap");
const { hashsetSteps } = require("../../client/src/algorithms/hashset");
const { stackUsingQueueSteps } = require("../../client/src/algorithms/stackUsingQueue");
const { queueUsingStackSteps } = require("../../client/src/algorithms/queueUsingStack");

const runAlgorithm = (algorithm, input) => {
  let steps = [];
  let result = null;

  try {
    const ops = JSON.parse(input); // 🔥 important (JSON input)

    switch (algorithm) {
      case "hashmap":
        steps = hashmapSteps(ops);
        result = "HashMap operations executed";
        break;

      case "hashset":
        steps = hashsetSteps(ops);
        result = "HashSet operations executed";
        break;

      case "stackQueue":
        steps = stackUsingQueueSteps(ops);
        result = "Stack using Queue executed";
        break;

      case "queueStack":
        steps = queueUsingStackSteps(ops);
        result = "Queue using Stack executed";
        break;

      default:
        throw new Error("Invalid algorithm selected");
    }

    return { steps, result };

  } catch (error) {
    throw new Error("Invalid JSON input format");
  }
};

module.exports = { runAlgorithm };
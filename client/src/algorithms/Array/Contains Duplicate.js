export const containsDuplicateSteps = (nums) => {
  const steps = [];
  const seen = new Set();

  steps.push({
    code: "Set<Integer> seen = new HashSet<>();",
    text: "Initializing an empty HashSet to keep track of unique numbers.",
    state: { seen: [], i: null }
  });

  for (let i = 0; i < nums.length; i++) {
    steps.push({
      code: `if (seen.contains(nums[${i}]))`,
      text: `Checking if ${nums[i]} has already been encountered.`,
      state: { seen: Array.from(seen), i }
    });

    if (seen.has(nums[i])) {
      steps.push({
        code: "return true;",
        text: `Duplicate found! ${nums[i]} is already in the set.`,
        state: { seen: Array.from(seen), i, found: true }
      });
      return steps;
    }

    seen.add(nums[i]);
    steps.push({
      code: `seen.add(nums[${i}]);`,
      text: `First time seeing ${nums[i]}. Adding it to the set.`,
      state: { seen: Array.from(seen), i }
    });
  }

  steps.push({
    code: "return false;",
    text: "Finished checking all numbers. No duplicates found.",
    state: { seen: Array.from(seen), i: nums.length }
  });
  return steps;
};
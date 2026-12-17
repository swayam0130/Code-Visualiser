export const twoSumSteps = (nums, target) => {
  const steps = [];
  const map = new Map();
  
  steps.push({
    code: "Map<Integer, Integer> map = new HashMap<>();",
    text: "Initializing an empty HashMap to store values and indices.",
    highlight: [1], // Line number in your Java code
    state: { map: {}, i: null, complement: null }
  });

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    steps.push({
      code: `int complement = target - nums[${i}];`,
      text: `Checking if ${target} - ${nums[i]} (${complement}) exists in the map.`,
      state: { map: Object.fromEntries(map), i, complement }
    });

    if (map.has(complement)) {
      steps.push({
        code: "return new int[] { map.get(complement), i };",
        text: `Found it! ${complement} was at index ${map.get(complement)}. Returning indices.`,
        state: { map: Object.fromEntries(map), i, complement, found: true }
      });
      return steps;
    }

    map.set(nums[i], i);
    steps.push({
      code: `map.put(nums[${i}], ${i});`,
      text: `Adding ${nums[i]} to the map with its index ${i}.`,
      state: { map: Object.fromEntries(map), i, complement }
    });
  }

  return steps;
};
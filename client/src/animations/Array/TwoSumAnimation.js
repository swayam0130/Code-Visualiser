/**
 * Generates step-by-step visualization for Two Sum.
 * Logic: Pick number -> Calculate Complement -> Check Map -> Store/Return
 */
export const getAnimationSteps = (nums, target, code) => {
  const steps = [];
  const map = {}; 

  // Initial State: Map is empty
  steps.push({
    explanation: "Initialize an empty HashMap to store values and their indices.",
    state: { i: -1, seen: { ...map }, diffText: `Target: ${target}` },
    code: "Map<Integer, Integer> map = new HashMap<>();"
  });

  for (let i = 0; i < nums.length; i++) {
    const currentNum = nums[i];
    const complement = target - currentNum;

    // STEP 1: Select the current element (The "Pick" phase)
    steps.push({
      explanation: `Iteration ${i + 1}: Examining index ${i} (value: ${currentNum}).`,
      state: { 
        i, 
        seen: { ...map }, 
        highlightIdx: i,
        diffText: `i = ${i} (val: ${currentNum})` 
      },
      code: "for (int i = 0; i < nums.length; i++) {"
    });

    // STEP 2: Calculate Complement
    steps.push({
      explanation: `Calculate complement: ${target} (target) - ${currentNum} (current) = ${complement}.`,
      state: { 
        i, 
        seen: { ...map }, 
        highlightIdx: i,
        diffText: `${target} - ${currentNum} = ${complement}` 
      },
      code: "int complement = target - nums[i];"
    });

    // STEP 3: Check Map
    const isFound = complement in map;
    steps.push({
      explanation: isFound 
        ? `Is ${complement} in the map? YES! Found at index ${map[complement]}.`
        : `Is ${complement} in the map? NO.`,
      state: { 
        i, 
        seen: { ...map }, 
        highlightIdx: isFound ? map[complement] : i,
        diffText: isFound ? `Found ${complement}!` : `${complement} not in map` 
      },
      code: "if (map.containsKey(complement)) {"
    });

    if (isFound) {
      // FINAL STEP: Match Found
      steps.push({
        explanation: `Success! Returning indices [${map[complement]}, ${i}].`,
        isFound: true,
        state: { 
          i, 
          foundIdx: map[complement],
          seen: { ...map }, 
          diffText: "Match Found!" 
        },
        code: "return new int[] { map.get(complement), i };"
      });
      return steps;
    }

    // STEP 4: Store in Map
    map[currentNum] = i;
    steps.push({
      explanation: `Store ${currentNum} in the map with its index ${i} for future checks.`,
      state: { 
        i, 
        seen: { ...map }, 
        diffText: `Map: {${currentNum} → ${i}}` 
      },
      code: "map.put(nums[i], i);"
    });
  }

  return steps;
};
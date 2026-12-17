/**
 * Optimized step-by-step visualization for Contains Duplicate.
 * Logic: Iteration tracking -> Pick num -> Set Check -> "Not there" Alert -> Add to Set
 */
export const getAnimationSteps = (nums, target, code) => {
  const steps = [];
  const seenSet = {}; 
  const n = nums.length;

  // Initial State
  steps.push({
    explanation: "Initialize an empty HashSet to keep track of numbers we have already seen.",
    state: { i: -1, seen: { ...seenSet }, diffText: "Set Initialized" },
    code: "HashSet<Integer> seen = new HashSet<>();"
  });

  for (let i = 0; i < n; i++) {
    const currentNum = nums[i];

    // 1. ITERATION START & PICK NUMBER
    steps.push({
      explanation: `Iteration ${i + 1}: Checking number ${currentNum} at index ${i}.`,
      state: { 
        i, 
        seen: { ...seenSet }, 
        highlightIdx: i,
        diffText: `Iteration ${i + 1}: num = ${currentNum}` 
      },
      code: "for (int num : nums) {"
    });

    // 2. CHECK SET
    const isDuplicate = currentNum in seenSet;
    steps.push({
      explanation: isDuplicate 
        ? `Is ${currentNum} in the set? YES! A duplicate has been found.`
        : `Is ${currentNum} in the set? No.`,
      state: { 
        i, 
        seen: { ...seenSet }, 
        highlightIdx: i,
        diffText: `Is ${currentNum} in set? ${isDuplicate ? "✅ YES" : "❌ No"}` 
      },
      code: "if (seen.contains(num)) return true;"
    });

    if (isDuplicate) {
      // 3. DUPLICATE FOUND
      steps.push({
        explanation: `Duplicate found: ${currentNum}. Returning true.`,
        isFound: true,
        state: { 
          i, 
          seen: { ...seenSet }, 
          diffText: "👉 Duplicate found → return true" 
        },
        code: "return true;"
      });
      return steps;
    }

    // 4. ADD TO SET WITH RED TEXT ALERT
    steps.push({
      explanation: `Since ${currentNum} was not in the set, we add it now.`,
      state: { 
        i, 
        seen: { ...seenSet }, 
        diffText: "element was not there it was added to the set" 
      },
      code: "seen.add(num);"
    });

    // Update internal tracking and show the updated set
    seenSet[currentNum] = "✔"; 
    steps.push({
      explanation: `Set now contains: {${Object.keys(seenSet).join(", ")}}. Moving to next iteration.`,
      state: { 
        i, 
        seen: { ...seenSet }, 
        diffText: `Add → {${Object.keys(seenSet).join(", ")}}` 
      },
      code: "seen.add(num);"
    });
  }

  // 5. NO DUPLICATE
  steps.push({
    explanation: "Checked all elements. No duplicates found.",
    state: { i: -1, seen: { ...seenSet }, diffText: "Result: FALSE" },
    code: "return false;"
  });

  return steps;
};
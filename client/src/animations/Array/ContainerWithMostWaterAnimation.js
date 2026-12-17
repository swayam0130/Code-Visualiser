/**
 * Step-by-step visualization for Container With Most Water.
 * Logic: Two pointers -> Calculate Area -> Update Max -> Move smaller pointer
 */
export const getAnimationSteps = (heights, target, code) => {
  const steps = [];
  let left = 0;
  let right = heights.length - 1;
  let maxArea = 0;

  // Initial State
  steps.push({
    explanation: "Initialize two pointers at the ends of the array and maxArea at 0.",
    state: { left, right, maxArea: 0, diffText: "Initial Pointers" },
    code: "int left = 0, right = height.length - 1; int maxArea = 0;"
  });

  while (left < right) {
    const hL = heights[left];
    const hR = heights[right];
    const width = right - left;
    const currentHeight = Math.min(hL, hR);
    const area = currentHeight * width;
    
    // Step 1: Calculate current area
    steps.push({
      explanation: `Step: Left=${left} (${hL}), Right=${right} (${hR}). Width=${width}.`,
      state: { 
        left, 
        right, 
        maxArea,
        highlightIdx: [left, right],
        diffText: `Area = min(${hL}, ${hR}) * ${width} = ${area}` 
      },
      code: "int area = Math.min(height[left], height[right]) * (right - left);"
    });

    // Step 2: Update Max Area
    const isNewMax = area > maxArea;
    if (isNewMax) maxArea = area;
    
    steps.push({
      explanation: isNewMax 
        ? `New Max Area found! ${area} is greater than ${maxArea - area + area === area ? maxArea : ""}.` 
        : `Current area ${area} is not greater than Max Area ${maxArea}.`,
      state: { 
        left, 
        right, 
        maxArea, 
        diffText: `maxArea = ${maxArea}` 
      },
      code: "maxArea = Math.max(maxArea, area);"
    });

    // Step 3: Move Pointers
    const moveLeft = hL < hR;
    steps.push({
      explanation: moveLeft 
        ? `Left height (${hL}) < Right height (${hR}). Moving left pointer inward.` 
        : `Right height (${hR}) <= Left height (${hL}). Moving right pointer inward.`,
      state: { 
        left, 
        right, 
        maxArea, 
        diffText: moveLeft ? "Move Left →" : "← Move Right" 
      },
      code: moveLeft ? "left++;" : "right--;"
    });

    if (moveLeft) left++;
    else right--;
  }

  // Final Result
  steps.push({
    explanation: "Pointers have met. The maximum area found is " + maxArea,
    state: { left: -1, right: -1, maxArea, diffText: `Final Max: ${maxArea}` },
    code: "return maxArea;"
  });

  return steps;
};
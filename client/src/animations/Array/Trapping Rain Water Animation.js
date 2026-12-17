export const getTrapWaterAnimationSteps = (height) => {
  const steps = [];
  let left = 0, right = height.length - 1;
  let lMax = 0, rMax = 0, total = 0;

  while (left < right) {
    steps.push({
      code: "compare",
      explanation: "Checking pointers at both ends.",
      state: { left, right, diffText: `L:${height[left]} vs R:${height[right]}` }
    });

    if (height[left] < height[right]) {
      lMax = Math.max(lMax, height[left]);
      total += (lMax - height[left]);
      steps.push({
        code: "processLeft",
        explanation: `Water trapped at left: ${lMax - height[left]}`,
        state: { left, lMax, total, diffText: `Total Water: ${total}` }
      });
      left++;
    } else {
      rMax = Math.max(rMax, height[right]);
      total += (rMax - height[right]);
      steps.push({
        code: "processRight",
        explanation: `Water trapped at right: ${rMax - height[right]}`,
        state: { right, rMax, total, diffText: `Total Water: ${total}` }
      });
      right--;
    }
  }
  return steps;
};
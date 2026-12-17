export const maxAreaSteps = (height) => {
  const steps = [];
  let left = 0;
  let right = height.length - 1;
  let maxArea = 0;

  while (left < right) {
    const currentHeight = Math.min(height[left], height[right]);
    const width = right - left;
    const area = currentHeight * width;
    maxArea = Math.max(maxArea, area);

    steps.push({
      code: `Calculate Area: min(${height[left]}, ${height[right]}) * ${width} = ${area}`,
      text: `Pointers at [${left}, ${right}]. Max area so far is ${maxArea}.`,
      state: { left, right, currentArea: area, maxArea }
    });

    if (height[left] < height[right]) {
      left++;
      steps.push({
        code: "left++;",
        text: `Left height is smaller, moving left pointer inward to find a taller line.`,
        state: { left, right, maxArea }
      });
    } else {
      right--;
      steps.push({
        code: "right--;",
        text: `Right height is smaller or equal, moving right pointer inward.`,
        state: { left, right, maxArea }
      });
    }
  }

  return steps;
};
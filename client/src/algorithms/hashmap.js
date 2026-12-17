export const hashmapSteps = (ops) => {
  return ops.map(op => ({
    code: `${op.type}(${op.key})`,
    text: `Performing ${op.type} operation on key ${op.key}`,
  }));
};
export const buildRunId = (prefix: string): string => {
  const timestamp = Date.now();
  const randomSuffix = Math.floor(Math.random() * 10_000);

  return `${prefix}-${timestamp}-${randomSuffix}`;
};

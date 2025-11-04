/**
 * Merges discontinuous time ranges based on a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Maximum gap (in ms) allowed between ranges to be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged time ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  // Sort the ranges by start time (slice to avoid mutating input)
  const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);
  const merged = [];
  let current = sortedRanges[0];

  for (let i = 1; i < sortedRanges.length; i++) {
    const next = sortedRanges[i];

    // If ranges overlap or are within the threshold gap, merge them
    if (next[0] <= current[1] + threshold) {
      current[1] = Math.max(current[1], next[1]);
    } else {
      // Push the current range and move on
      merged.push(current);
      current = next;
    }
  }

  // Push the last merged range
  merged.push(current);

  return merged;
};

module.exports = { mergeTimeRanges };

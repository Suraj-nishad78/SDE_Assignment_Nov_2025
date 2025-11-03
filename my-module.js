/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Your code here
  if (!ranges || ranges === 0) return [];

  //Sort range by start time
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];

  let [start, end] = ranges[0];
  for(let i=1;i<ranges.length;i++){
    let[nextStart, nextEnd] = ranges[i];

    //check if the next range overlap or is within the threshold gap
    if(nextStart <= end+threshold){

        end = Math.max(end, nextEnd);
    }else{

      // Push the finished range
        merged.push([start, end]);
        [start, end] = [nextStart, nextEnd];
    }
  }

  //Push last range into the array
  merged.push([start, end]);

  return merged;

};

export {mergeTimeRanges}

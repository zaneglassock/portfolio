/**
 * Survivors at each exact age, out of 100,000 born alive: the Social Security
 * Administration's 2023 period life table (as used in the 2026 Trustees
 * Report), men and women averaged. https://www.ssa.gov/oact/STATS/table4c6.html
 *
 * Mean age at death on this table is about 78; the median about 82. About 1
 * in 100 die before 18, and about 2 in 100 live past 100.
 */
export const lives = [
  100000, 99443, 99400, 99372, 99350, 99334, 99318, 99306, 99295, 99284, 99274, 99262, 99250, 99234, 99216, 99190, 99156, 99111, 99054, 98986,
  98910, 98827, 98738, 98645, 98548, 98445, 98336, 98222, 98102, 97974, 97838, 97694, 97540, 97378, 97208, 97032, 96849, 96660, 96462, 96255,
  96038, 95811, 95572, 95322, 95058, 94782, 94494, 94194, 93881, 93550, 93198, 92820, 92414, 91980, 91511, 91006, 90464, 89875, 89238, 88550,
  87812, 87018, 86165, 85251, 84276, 83242, 82146, 80992, 79776, 78498, 77145, 75714, 74193, 72578, 70858, 69022, 67064, 64970, 62706, 60282,
  57696, 54953, 52048, 48995, 45808, 42499, 39078, 35562, 31981, 28370, 24784, 21294, 17963, 14852, 12008, 9472, 7274, 5427, 3926, 2756,
  1878, 1241, 792, 488, 290, 165, 90, 46, 23, 10, 4, 2, 0,
] as const;

/**
 * An age at death, in years (with a fraction), drawn in proportion to the
 * table. With `from`, only lives that reach that age are drawn (the table's
 * shape above it is kept).
 */
export function drawLifespan(rand: () => number = Math.random, from = 0): number {
  let u = rand() * lives[from];
  for (let x = from; x < lives.length - 1; x++) {
    const died = lives[x] - lives[x + 1];
    if (u < died) return x + rand();
    u -= died;
  }
  return lives.length - 1;
}

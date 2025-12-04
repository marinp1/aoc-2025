/**
 * Splits array into chunks of 10 to work around the recursion limit
 */
export type ChunkOf20<T extends any[], U extends any[] = []> = T extends []
  ? U
  : T extends [
        infer I1,
        infer I2,
        infer I3,
        infer I4,
        infer I5,
        infer I6,
        infer I7,
        infer I8,
        infer I9,
        infer I10,
        infer I11,
        infer I12,
        infer I13,
        infer I14,
        infer I15,
        infer I16,
        infer I17,
        infer I18,
        infer I19,
        infer I20,
        ...infer Rest,
      ]
    ? ChunkOf20<
        Rest,
        [
          ...U,
          [
            I1,
            I2,
            I3,
            I4,
            I5,
            I6,
            I7,
            I8,
            I9,
            I10,
            I11,
            I12,
            I13,
            I14,
            I15,
            I16,
            I17,
            I18,
            I19,
            I20,
          ],
        ]
      >
    : [...U, T];

import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type {
  Length,
  PadStringEnd,
  SplitStringByChar,
  SplitStringToPartsOfLength,
} from "#types/string-utils";
import type { GreaterThanWithStrings } from "#types/comparisons";
import type { Sum } from "#types/sum";
import type { SumArray } from "#types/array-utils";

type DATA = INPUT;

type SplitData = SplitStringByChar<DATA, ",">;

type NumbersTo10 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/** Get factors for given number  */
type GetFactors<N extends number> = {
  1: { 1: 1 };
  2: { 1: 2 };
  3: { 1: 3 };
  4: { 1: 4; 2: 2 };
  5: { 1: 5 };
  6: { 1: 6; 2: 3; 3: 2 };
  7: { 1: 7 };
  8: { 1: 8; 2: 4; 4: 2 };
  9: { 1: 9; 3: 3 };
  10: { 1: 10; 2: 5; 5: 2 };
} extends infer M
  ? N extends keyof M
    ? M[N]
    : never
  : never;

type SplitInterval<S extends string, E extends string> = [
  Length<S>,
  Length<E>,
] extends [infer LenA extends number, infer LenB extends number]
  ? LenA extends LenB
    ? [[S, E]]
    : [[S, PadStringEnd<"9", LenA, "9">], [PadStringEnd<"1", LenB, "0">, E]]
  : never;

type SplitId<S extends string> =
  SplitStringByChar<S, "-"> extends [
    infer A extends string,
    infer B extends string,
  ]
    ? A extends B
      ? never
      : GreaterThanWithStrings<A, B> extends true
        ? never
        : GreaterThanWithStrings<"10", B> extends true
          ? never
          : GreaterThanWithStrings<"10", A> extends true
            ? SplitInterval<"10", B>
            : SplitInterval<A, B>
    : never;

type LoopData<S, List extends [string, string][] = []> = S extends [
  infer H extends string,
  ...infer T,
]
  ? SplitId<H> extends infer Res extends [string, string][]
    ? [Res] extends [never]
      ? LoopData<T, List>
      : LoopData<T, [...List, ...Res]>
    : never
  : List;

type GetStringOfLength<
  Start extends number,
  Length extends NumbersTo10,
> = Length extends 1
  ? `${Start}`
  : Length extends 2
    ? `${Start}${Start}`
    : Length extends 3
      ? `${Start}${Start}${Start}`
      : Length extends 4
        ? `${Start}${Start}${Start}${Start}`
        : Length extends 5
          ? `${Start}${Start}${Start}${Start}${Start}`
          : Length extends 6
            ? `${Start}${Start}${Start}${Start}${Start}${Start}`
            : Length extends 7
              ? `${Start}${Start}${Start}${Start}${Start}${Start}${Start}`
              : Length extends 8
                ? `${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}`
                : Length extends 9
                  ? `${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}`
                  : Length extends 10
                    ? `${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}${Start}`
                    : never;

type FindInvalidIds<
  Start extends number,
  End extends number,
  Min extends string,
  Max extends string,
  MultiplicationCount extends NumbersTo10,
  InvalidIds extends number,
  SumOfInvalidIds extends number,
> = GetStringOfLength<
  Start,
  MultiplicationCount
> extends `${infer Cand extends number}`
  ? GreaterThanWithStrings<Min, `${Cand}`> extends true
    ? FindInvalidIds<
        Sum<Start, 1>,
        End,
        Min,
        Max,
        MultiplicationCount,
        InvalidIds,
        SumOfInvalidIds
      >
    : GreaterThanWithStrings<`${Cand}`, Max> extends true
      ? [InvalidIds, SumOfInvalidIds]
      : Start extends End
        ? [
            InvalidIds | Cand,
            Cand extends InvalidIds
              ? SumOfInvalidIds
              : Sum<SumOfInvalidIds, Cand>,
          ]
        : FindInvalidIds<
            Sum<Start, 1>,
            End,
            Min,
            Max,
            MultiplicationCount,
            InvalidIds | Cand,
            Cand extends InvalidIds
              ? SumOfInvalidIds
              : Sum<SumOfInvalidIds, Cand>
          >
  : never;

type CleanedIntervals = LoopData<SplitData>;

type DividedByFactors<
  T,
  Response extends Record<
    1 | 2 | 3 | 4 | 5,
    { interval: string[]; partLength: number }[]
  > = {
    1: [];
    2: [];
    3: [];
    4: [];
    5: [];
  },
> = T extends [[infer A extends string, infer B extends string], ...infer Rest]
  ? GetFactors<Length<A>> extends infer F
    ? {
        1: 1 extends keyof F
          ? [...Response[1], { interval: [A, B]; partLength: F[1]; factor: 1 }]
          : Response[1];
        2: 2 extends keyof F
          ? [...Response[2], { interval: [A, B]; partLength: F[2]; factor: 2 }]
          : Response[2];
        3: 3 extends keyof F
          ? [...Response[3], { interval: [A, B]; partLength: F[3]; factor: 3 }]
          : Response[3];
        4: 4 extends keyof F
          ? [...Response[4], { interval: [A, B]; partLength: F[4]; factor: 4 }]
          : Response[4];
        5: 5 extends keyof F
          ? [...Response[5], { interval: [A, B]; partLength: F[5]; factor: 5 }]
          : Response[5];
      } extends infer NextResponse extends Record<
        1 | 2 | 3 | 4 | 5,
        { interval: string[]; partLength: number }[]
      >
      ? DividedByFactors<Rest, NextResponse>
      : never
    : never
  : Response;

type FactorCalculation<
  T,
  InvalidIds extends number,
  SumOfInvalidIds extends number = 0,
> = T extends [
  {
    interval: [infer A extends string, infer B extends string];
    partLength: infer PL extends NumbersTo10;
    factor: infer F extends NumbersTo10;
  },
  ...infer Rest,
]
  ? [
      A,
      B,
      SplitStringToPartsOfLength<A, F>,
      SplitStringToPartsOfLength<B, F>,
    ] extends [
      infer Min extends string,
      infer Max extends string,
      `${infer Start extends number}`,
      `${infer End extends number}`,
    ]
    ? FindInvalidIds<
        Start,
        End,
        Min,
        Max,
        PL,
        InvalidIds,
        SumOfInvalidIds
      > extends [
        infer NextInvalidIds extends number,
        infer NextSumOfInvalidIds extends number,
      ]
      ? FactorCalculation<Rest, NextInvalidIds, NextSumOfInvalidIds>
      : never
    : never
  : [InvalidIds, SumOfInvalidIds];

type IntervalFactors = DividedByFactors<CleanedIntervals>;

type PartN = FactorCalculation<IntervalFactors[1], 0>;
type Part2 = FactorCalculation<IntervalFactors[2], PartN[0]>;
type Part3 = FactorCalculation<IntervalFactors[3], Part2[0]>;
type Part4 = FactorCalculation<IntervalFactors[4], Part3[0]>;
type Part5 = FactorCalculation<IntervalFactors[5], Part4[0]>;

type SumOfInvalids = SumArray<
  [PartN[1], Part2[1], Part3[1], Part4[1], Part5[1]]
>;

// 48769302498 -- too low
// 48775049657 -- not correct
// 48778605167 -- correct
// 48778605173 -- not correct
// 48778605209 -- too high

import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type {
  SplitStringByChar,
  Length,
  PadStringEnd,
  SplitString,
} from "#types/string-utils";
import type { IsEven } from "#types/number-utils";
import type { Sum } from "#types/sum";
import type { Minus } from "#types/minus";
import type { GreaterThanWithStrings } from "#types/comparisons";
import type { SumArray } from "#types/array-utils";

type DATA = INPUT;

type SplitData = SplitStringByChar<DATA, ",">;

type Cap<N extends number, Type = "START" | "END"> = [
  `${N}`,
  Length<N>,
] extends [`${infer H}${string}`, infer Len extends number]
  ? IsEven<Len> extends true
    ? `${N}`
    : Type extends "START"
      ? PadStringEnd<"1", Sum<Len, 1>, "0">
      : Type extends "END"
        ? PadStringEnd<"9", Minus<Len, 1>, "9">
        : never
  : never;

type SplitId<S extends string> =
  SplitStringByChar<S, "-"> extends [
    `${infer A extends number}`,
    `${infer B extends number}`,
  ]
    ? [Cap<A, "START">, Cap<B, "END">] extends [
        infer A extends string,
        infer B extends string,
      ]
      ? A extends B
        ? never
        : GreaterThanWithStrings<A, B> extends true
          ? never
          : [A, B]
      : never
    : never;

type LoopData<S, List extends [string, string][] = []> = S extends [
  infer H extends string,
  ...infer T,
]
  ? SplitId<H> extends infer Res extends [string, string]
    ? [Res] extends [never]
      ? LoopData<T, List>
      : LoopData<T, [...List, Res]>
    : never
  : List;

type CleanedIntervals = LoopData<SplitData>;

type CountUntil<
  Start extends number,
  End extends number,
  Min extends string,
  Max extends string,
  Total extends number = 0,
> = `${Start}${Start}` extends `${infer Cand extends number}`
  ? GreaterThanWithStrings<Min, `${Cand}`> extends true
    ? CountUntil<Sum<Start, 1>, End, Min, Max, Total>
    : GreaterThanWithStrings<`${Cand}`, Max> extends true
      ? Total
      : Start extends End
        ? Sum<Total, Cand>
        : CountUntil<Sum<Start, 1>, End, Min, Max, Sum<Total, Cand>>
  : never;

type ParseCleaned<S, List extends any[] = []> = S extends [
  [infer A extends string, infer B extends string],
  ...infer Tail,
]
  ? [SplitString<A>, SplitString<B>] extends [
      `${infer SplitA extends number}`,
      `${infer SplitB extends number}`,
    ]
    ? ParseCleaned<Tail, [...List, CountUntil<SplitA, SplitB, A, B>]>
    : never
  : List;

type InvalidIdList = ParseCleaned<CleanedIntervals>;
type InvalidIdCount = SumArray<InvalidIdList>;

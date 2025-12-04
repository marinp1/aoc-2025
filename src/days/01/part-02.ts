import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type { SplitStringByChar } from "#types/string-utils";
import type { Sum } from "#types/sum";
import type { Minus } from "#types/minus";
import type { DivideBy100 } from "#types/number-utils";
import type { ChunkOf50 } from "#types/chunk-50";
import type { GreaterThanOrEqual } from "#types/comparisons";

type INPUT_DATA = INPUT;
type Input = SplitStringByChar<INPUT_DATA, "\n">;

type TurnToRight<
  PreviousPosition extends number,
  TurnCount extends number,
> = DivideBy100<TurnCount> extends [
  infer FullRotations extends number,
  infer LeftOver extends number,
]
  ? DivideBy100<Sum<PreviousPosition, LeftOver>> extends [
      infer AdditionalTurn extends number,
      infer NextPosition extends number,
    ]
    ? [Sum<FullRotations, AdditionalTurn>, NextPosition]
    : never
  : never;

type TurnToLeft<
  PreviousPosition extends number,
  TurnCount extends number,
> = DivideBy100<TurnCount> extends [
  infer FullRotations extends number,
  infer LeftOver extends number,
]
  ? (
      GreaterThanOrEqual<LeftOver, PreviousPosition> extends true
        ? [
            PreviousPosition extends 0 ? FullRotations : Sum<FullRotations, 1>,
            DivideBy100<Minus<Sum<100, PreviousPosition>, LeftOver>>,
          ]
        : [FullRotations, DivideBy100<Minus<PreviousPosition, LeftOver>>]
    ) extends [
      infer ByZero extends number,
      [number, infer NextPosition extends number],
    ]
    ? [ByZero, NextPosition]
    : never
  : never;

type GetNextPosition<
  Type extends string,
  Prev extends number,
  Turn extends number,
> = Type extends `L`
  ? TurnToLeft<Prev, Turn>
  : Type extends `R`
    ? TurnToRight<Prev, Turn>
    : never;

type CountZeroPositions<
  R extends string[],
  LastPosition extends number,
  ZeroPositionCount extends number,
> = R extends [infer H extends string, ...infer T extends string[]]
  ? H extends `${infer Type extends string}${infer D extends number}`
    ? GetNextPosition<Type, LastPosition, D> extends [
        infer ZeroVisits extends number,
        infer NextPosition extends number,
      ]
      ? CountZeroPositions<T, NextPosition, Sum<ZeroPositionCount, ZeroVisits>>
      : never
    : never
  : [LastPosition, ZeroPositionCount];

type InputChunks = ChunkOf50<Input>;

type ChunkCalculation<
  C,
  LastPosition extends number,
  ZeroCount extends number,
> = C extends [infer C extends string[], ...infer Rest]
  ? CountZeroPositions<C, LastPosition, ZeroCount> extends [
      infer L extends number,
      infer R extends number,
    ]
    ? ChunkCalculation<Rest, L, R>
    : never
  : ZeroCount;

type ZeroPositionCount = ChunkCalculation<InputChunks, 50, 0>;

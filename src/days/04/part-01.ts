import type { EXAMPLE } from "./example.ts";
import type { INPUT } from "./input.ts";

import type { Minus } from "#types/minus";
import type { Sum } from "#types/sum";
import type { Length, SplitStringByChar } from "#types/string-utils";
import type { EmptyArrayOfLength, SumArray } from "#types/array-utils";
import type { ChunkOf50 } from "#types/chunk-50";
import type { LastOfUnion } from "#types/utils";

type Input = INPUT;

type RollRows = SplitStringByChar<Input, "\n">;

type GetRollPositions<
  Row extends string,
  LastPosition extends number = 0,
  Result extends number = never,
> = Row extends `${infer Head extends string | ""}@${infer Rest extends string | ""}`
  ? Sum<LastPosition, Length<Head>> extends infer N extends number
    ? GetRollPositions<`_${Rest}`, N, Result | N>
    : never
  : Result;

type GetRollPositionsList<
  Row extends string,
  LastPosition extends number = 0,
  Result extends number[] = [],
> = Row extends `${infer Head extends string | ""}@${infer Rest extends string | ""}`
  ? Sum<LastPosition, Length<Head>> extends infer N extends number
    ? GetRollPositionsList<`_${Rest}`, N, [...Result, N]>
    : never
  : Result;

type RollArrayList = EmptyArrayOfLength<RollRows["length"]>;

type RollArray = RollArrayList[number];

type RollPositions = {
  [x in RollArray]: GetRollPositions<RollRows[x]>;
};

type RollPositionLists = {
  [x in RollArray]: GetRollPositionsList<RollRows[x]>;
};

export type LessThanFourInUnion<
  T,
  S extends number = 0,
  D extends never[] = [],
> = D["length"] extends 10
  ? never
  : S extends 4
    ? 0
    : [T] extends [never]
      ? 1
      : LastOfUnion<T> extends infer L
        ? LessThanFourInUnion<Exclude<T, L>, Sum<S, 1>, [...D, never]>
        : never;

type Neighbors<X extends number, Y extends number> = [
  Minus<X, 1>,
  Sum<X, 1>,
  Minus<Y, 1>,
  Sum<Y, 1>,
] extends [
  infer Left extends number,
  infer Right extends number,
  infer Top extends number,
  infer Bottom extends number,
]
  ? [
      Top extends RollArray ? RollPositions[Top] : never,
      Y extends RollArray ? RollPositions[Y] : never,
      Bottom extends RollArray ? RollPositions[Bottom] : never,
    ] extends [infer TopRow, infer CurrentRow, infer BottomRow]
    ?
        | `B${Extract<BottomRow, Left | Right | X>}`
        | `C${Extract<CurrentRow, Left | Right>}`
        | `T${Extract<TopRow, Left | Right | X>}` extends infer I
      ? LessThanFourInUnion<I>
      : never
    : never
  : never;

type LoopNeighbors<
  Y extends number,
  Xs,
  Result extends number = 0,
> = Xs extends [infer Head extends number, ...infer Rest]
  ? Neighbors<Head, Y> extends infer I extends number
    ? LoopNeighbors<Y, Rest, Sum<Result, I>>
    : never
  : Result;

type CountsByRow = {
  [x in RollArray]: LoopNeighbors<x, RollPositionLists[x]>;
};

type ChunkList = ChunkOf50<RollArrayList>;

type SumRows<A, T extends number = 0> = A extends [
  infer H extends RollArray,
  ...infer Rest,
]
  ? SumRows<Rest, Sum<T, CountsByRow[H]>>
  : T;

type ChunkPart1 = SumRows<ChunkList[0]>;
type ChunkPart2 = SumRows<ChunkList[1]>;
type ChunkPart3 = SumRows<ChunkList[2]>;

type Totals = SumArray<[ChunkPart1, ChunkPart2, ChunkPart3]>;

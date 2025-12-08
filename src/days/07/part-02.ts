import type { EXAMPLE, EXAMPLE_2 } from "./example";
import type { INPUT } from "./input";
import type { Length, SplitStringByChar } from "#types/string-utils";
import type { EmptyArrayOfLength, SumArray } from "#types/array-utils";
import type { Sum } from "#types/sum";
import type { Minus } from "#types/minus";
import type { UnionLength } from "#types/utils";

type Input = EXAMPLE_2;

type SplitInput = SplitStringByChar<Input, "\n">;
type SplitInputIndexList = EmptyArrayOfLength<SplitInput["length"]>;
type SplitInputIndices = SplitInputIndexList[number];

type IndexOf<
  C extends string,
  T extends string,
> = T extends `${infer A}${C}${infer B}` ? [Length<A>, B] : never;

type StartIndex = IndexOf<"S", SplitInput[0]>[0];

type Rows = {
  [x in SplitInputIndices]: SplitStringByChar<SplitInput[x], "">;
};

type HasSplitter<RowIndex extends SplitInputIndices> =
  "^" extends Rows[RowIndex][number] ? true : false;

type GetTimelines<
  T,
  TimelineCounts extends number[],
  Beams extends number,
> = T extends SplitInputIndices
  ? HasSplitter<T> extends true
    ? {
        [x in Beams as Rows[T][x] extends `^` ? x : never]:
          | Minus<x, 1>
          | Sum<x, 1>;
      } extends infer I
      ? I[keyof I] extends infer SplitBeams extends number
        ? Exclude<Beams, keyof I> | SplitBeams extends infer NextBeams extends
            number
          ? GetTimelines<
              Sum<T, 1>,
              [...TimelineCounts, UnionLength<NextBeams>],
              NextBeams
            >
          : never
        : never
      : never
    : GetTimelines<Sum<T, 1>, TimelineCounts, Beams>
  : TimelineCounts;

type TotalTimelineCounts = GetTimelines<0, [], StartIndex>;

type Total = SumArray<TotalTimelineCounts>;

// 3120 -- too low

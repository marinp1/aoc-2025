import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type { Length, SplitStringByChar } from "#types/string-utils";
import type { EmptyArrayOfLength } from "#types/array-utils";
import type { Sum } from "#types/sum";
import type { Minus } from "#types/minus";
import type { UnionLength } from "#types/utils";

type Input = INPUT;

type SplitInput = SplitStringByChar<Input, "\n">;

type SplitInputIndexList = EmptyArrayOfLength<SplitInput["length"]>;

type IndexOf<
  C extends string,
  T extends string,
> = T extends `${infer A}${C}${infer B}` ? [Length<A>, B] : never;

type StartIndex = IndexOf<"S", SplitInput[0]>[0];

type Rows = {
  [x in SplitInputIndexList[number]]: SplitStringByChar<SplitInput[x], "">;
};

type HasSplitter<RowIndex extends SplitInputIndexList[number]> =
  "^" extends Rows[RowIndex][number] ? true : false;

type SplitBeam<
  T,
  Beams extends number,
  SplitCount extends number = 0,
> = T extends SplitInputIndexList[number]
  ? HasSplitter<T> extends true
    ? {
        [x in Beams as Rows[T][x] extends `^` ? x : never]:
          | Minus<x, 1>
          | Sum<x, 1>;
      } extends infer I
      ? I[keyof I] extends infer NextBeams extends number
        ? SplitBeam<
            Sum<T, 1>,
            Exclude<Beams, keyof I> | NextBeams,
            Sum<SplitCount, UnionLength<keyof I>>
          >
        : never
      : never
    : SplitBeam<Sum<T, 1>, Beams, SplitCount>
  : SplitCount;

type TotalSplitCount = SplitBeam<0, StartIndex>;

// 783 -- too low
// 1504 -- correct
// 1644 -- too high

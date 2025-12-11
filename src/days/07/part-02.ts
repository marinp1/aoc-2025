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
  C extends number,
  BeamPaths extends string,
> = T extends SplitInputIndices
  ? HasSplitter<T> extends true
    ? {
        [x in BeamPaths]: x extends `${infer N1 extends number}>${string}`
          ? Rows[T][N1] extends "^"
            ? [Sum<N1, 1>, Minus<N1, 1>] extends [
                infer A extends number,
                infer B extends number,
              ]
              ? `${A | B}>${N1}`
              : never
            : `${N1}>${N1}`
          : never;
      } extends infer I
      ? I[keyof I] extends infer NextPaths extends string
        ? [UnionLength<NextPaths>, UnionLength<BeamPaths>] extends [
            infer NLen extends number,
            infer OLen extends number,
          ]
          ? GetTimelines<Sum<T, 1>, Sum<C, OLen>, NextPaths>
          : never
        : never
      : never
    : GetTimelines<Sum<T, 1>, C, BeamPaths>
  : C;

type C1 = GetTimelines<0, 0, `${StartIndex}>0>`>;

//type Total = UnionLength<TotalTimelineCounts>;

// 3120 -- too low
// 4410 -- too low
// 4538

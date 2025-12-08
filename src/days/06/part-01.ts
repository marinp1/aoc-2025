import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type {
  SplitStringByChar,
  SplitStringByWhiteSpace,
  SplitStringByWhiteSpace2,
} from "#types/string-utils";
import type { Minus } from "#types/minus";
import type { Sum } from "#types/sum";
import type { LastOfUnion } from "#types/utils";
import type { Multiply } from "#types/number-utils";

type Input = INPUT;

type SplitInput = SplitStringByChar<Input, "\n">;
type OperationsRow = SplitInput[Minus<SplitInput["length"], 1>];

type Operations = SplitStringByWhiteSpace<OperationsRow>;

type UnionOfLength<
  N extends number,
  S extends number = 0,
  U extends number = never,
  D extends number = 0,
> = N extends U
  ? U
  : D extends 500
    ? [N, S, U]
    : UnionOfLength<N, Sum<S, 1>, U | S, Sum<D, 1>>;

/**
 * Row indices where inputs are found.
 */
type InputIndices = UnionOfLength<Minus<SplitInput["length"], 2>>;

type ParsedInput = {
  [x in InputIndices]: SplitStringByWhiteSpace2<SplitInput[x]>;
};

/**
 * Operation indices
 */
type OperationIndicesP1 = UnionOfLength<Minus<Operations["length"], 1>>;
type OperationIndices = OperationIndicesP1 extends [
  infer N extends number,
  infer S extends number,
  infer U extends number,
]
  ? UnionOfLength<N, S, U>
  : OperationIndicesP1;

type ByOperation = {
  [x in OperationIndices]: ParsedInput[InputIndices][x];
};

type SumUnion<T, S extends number = 0> = [T] extends [never]
  ? S
  : LastOfUnion<T> extends infer L extends number
    ? SumUnion<Exclude<T, L>, Sum<S, L>>
    : never;

type MultiplyUnion<T, S extends number = never> = [T] extends [never]
  ? S
  : LastOfUnion<T> extends infer L extends number
    ? ([S] extends [never] ? L : Multiply<S, L>) extends infer R extends number
      ? MultiplyUnion<Exclude<T, L>, R>
      : never
    : never;

type CalculateUnion<Operation extends string, T> = Operation extends `+`
  ? SumUnion<T>
  : Operation extends `*`
    ? MultiplyUnion<T>
    : never;

type OperationTotals = {
  [x in OperationIndices]: CalculateUnion<Operations[x], ByOperation[x]>;
};

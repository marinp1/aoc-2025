import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type {
  SplitStringByChar,
  SplitStringByWhiteSpace,
  SplitStringByWhiteSpace2,
} from "#types/string-utils";
import type { Minus } from "#types/minus";
import type { Sum } from "#types/sum";
import type { MultiplyArray } from "#types/multiply";
import type { EmptyArrayOfLength, SumArray } from "#types/array-utils";

type Input = INPUT;

type SplitInput = SplitStringByChar<Input, "\n">;
type OperationsRow = SplitInput[Minus<SplitInput["length"], 1>];

type Operations = SplitStringByWhiteSpace<OperationsRow>;

/**
 * Row indices where inputs are found.
 */
type InputIndexArray = EmptyArrayOfLength<Minus<SplitInput["length"], 1>>;

type ParsedInput = {
  [x in InputIndexArray[number]]: SplitStringByWhiteSpace2<SplitInput[x]>;
};

/**
 * Operation indices
 */
type OperationIndexArray = EmptyArrayOfLength<Operations["length"]>;

type OperationIndices = OperationIndexArray[number];

/**
 * Lazy hardoced indices
 */
type ByOperation = {
  [x in OperationIndices]: [
    ParsedInput[0][x],
    ParsedInput[1][x],
    ParsedInput[2][x],
    ParsedInput[3][x],
  ];
};

type CalculateArray<
  Operation extends string,
  T extends number[],
> = Operation extends `+`
  ? SumArray<T>
  : Operation extends `*`
    ? MultiplyArray<T>
    : never;

type OperationTotals = {
  [x in OperationIndices]: CalculateArray<Operations[x], ByOperation[x]>;
};

type GetTotalSum<
  I extends number,
  E extends number,
  S extends number = 0,
> = I extends E
  ? S
  : I extends OperationIndices
    ? GetTotalSum<Sum<I, 1>, E, Sum<S, OperationTotals[I]>>
    : S;

type S1 = GetTotalSum<0, 100>;
type S2 = GetTotalSum<100, 200>;
type S3 = GetTotalSum<200, 300>;
type S4 = GetTotalSum<300, 400>;
type S5 = GetTotalSum<400, 500>;
type S6 = GetTotalSum<500, 600>;
type S7 = GetTotalSum<600, 700>;
type S8 = GetTotalSum<700, 800>;
type S9 = GetTotalSum<800, 900>;
type S10 = GetTotalSum<900, 1000>;

type TotalSum = SumArray<[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]>;

// 4791983072826 -- too low
// 5316572080628 -- correct

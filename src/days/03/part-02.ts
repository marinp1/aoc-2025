import type { EXAMPLE } from "./example.ts";
import type { INPUT } from "./input.ts";
import type { Length, SplitStringByChar } from "#types/string-utils";
import type { LastOfUnion } from "#types/utils";
import type { Sum } from "#types/sum.js";

type Input = INPUT;

type BatteryRows = SplitStringByChar<Input, "\n">;

type Number = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type BatteryCounts = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

type BatteryRests = {
  1: `${number}${number}${number}${number}${number}${number}${number}${number}${number}${number}${number}${string | ""}`;
  2: `${number}${number}${number}${number}${number}${number}${number}${number}${number}${number}${string | ""}`;
  3: `${number}${number}${number}${number}${number}${number}${number}${number}${number}${string | ""}`;
  4: `${number}${number}${number}${number}${number}${number}${number}${number}${string | ""}`;
  5: `${number}${number}${number}${number}${number}${number}${number}${string | ""}`;
  6: `${number}${number}${number}${number}${number}${number}${string | ""}`;
  7: `${number}${number}${number}${number}${number}${string | ""}`;
  8: `${number}${number}${number}${number}${string | ""}`;
  9: `${number}${number}${number}${string | ""}`;
  10: `${number}${number}${string | ""}`;
  11: `${number}${string | ""}`;
  12: `${string | ""}`;
};

type NthBattery<N extends BatteryCounts, BatteryRow extends string> = {
  [x in Number]: BatteryRow extends `${string | ""}${x}${infer Rest extends BatteryRests[N]}`
    ? [x, Rest, Length<Rest>]
    : never;
};

type RType = [Number, string, number];

type Calc<
  N extends never[],
  Row extends string,
  Resp extends string = ``,
> = N["length"] extends 13
  ? Resp
  : (
        N["length"] extends BatteryCounts
          ? NthBattery<N["length"], Row>
          : never
      ) extends infer Temp extends Record<Number, RType>
    ? LastOfUnion<Temp[Number][0]> extends infer LargestValue extends Number
      ? Temp[LargestValue] extends infer Temp2 extends RType
        ? Calc<[...N, never], Temp2[1], `${Resp}${LargestValue}`>
        : never
      : never
    : Resp;

type LoopRows<S, CumulativeJoltage extends number = 0> = S extends [
  infer R extends string,
  ...infer Rest,
]
  ? Calc<[never], R> extends `${infer Joltage extends number}`
    ? LoopRows<Rest, Sum<CumulativeJoltage, Joltage>>
    : never
  : CumulativeJoltage;

type TotalJoltage = LoopRows<BatteryRows>;

// 173577199527257 -- correct

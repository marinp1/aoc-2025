import type { EXAMPLE } from "./example.ts";
import type { INPUT } from "./input.ts";
import type { Length, SplitStringByChar } from "#types/string-utils";
import type { LastOfUnion } from "#types/utils";
import type { Sum } from "#types/sum";

type Input = INPUT;

type BatteryRows = SplitStringByChar<Input, "\n">;

type Number = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type FirstBattery<BatteryRow extends string> = {
  [x in Number]: BatteryRow extends `${string | ""}${x}${infer Rest extends `${Number}${string}`}`
    ? [x, `${Rest}`, Length<Rest>]
    : never;
}[Number];

type SecondBattery<BatteryRow extends string> = {
  [x in Number]: BatteryRow extends `${string | ""}${x}${infer Rest extends string | ""}`
    ? [x, Rest, Length<Rest>]
    : never;
}[Number];

type RType = [Number, string, number];

type GetJoltage<BatteryRow extends string> =
  FirstBattery<BatteryRow> extends infer A extends RType
    ? LastOfUnion<A[0]> extends infer FirstValue extends number
      ? Extract<A, [FirstValue, string, number]> extends infer B extends RType
        ? SecondBattery<B[1]> extends infer C extends RType
          ? LastOfUnion<C[0]> extends infer SecondValue extends number
            ? `${FirstValue}${SecondValue}` extends `${infer N extends number}`
              ? N
              : never
            : never
          : never
        : never
      : never
    : never;

type LoopRows<S, CumulativeJoltage extends number = 0> = S extends [
  infer R extends string,
  ...infer Rest,
]
  ? GetJoltage<R> extends infer Joltage extends number
    ? LoopRows<Rest, Sum<CumulativeJoltage, Joltage>>
    : never
  : CumulativeJoltage;

type TotalJoltage = LoopRows<BatteryRows>;

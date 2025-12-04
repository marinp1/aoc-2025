import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type { SplitStringByChar } from "#types/string-utils";
import type { Sum } from "#types/sum";
import type { Minus } from "#types/minus";
import type { DivideBy100 } from "#types/number-utils";
import type { ChunkOf50 } from "#types/chunk-50";

type INPUT_DATA = INPUT;
type Input = SplitStringByChar<INPUT_DATA, "\n">;

type Mod<N extends number> =
  DivideBy100<N> extends [number, infer M extends number] ? M : never;

type ModRight<N extends number> =
  DivideBy100<Sum<N, 100>> extends [number, infer Modulo extends number]
    ? Modulo
    : never;

type ModLeft<N extends number> = `${N}` extends `-${string}`
  ? DivideBy100<Sum<N, 100>> extends [number, infer Modulo extends number]
    ? Minus<100, Modulo>
    : never
  : N;

type GetOnlyZeroPositions<
  R extends string[],
  LastPosition extends number = 50,
  ZeroPositionCount extends number = 0,
> = R extends [infer H extends string, ...infer T extends string[]]
  ? (
      H extends `L${infer D extends number}`
        ? ModLeft<Minus<LastPosition, Mod<D>>>
        : H extends `R${infer D extends number}`
          ? ModRight<Sum<LastPosition, Mod<D>>>
          : never
    ) extends infer NextPosition extends number
    ? GetOnlyZeroPositions<
        T,
        NextPosition,
        NextPosition extends 0 ? Sum<ZeroPositionCount, 1> : ZeroPositionCount
      >
    : never
  : [LastPosition, ZeroPositionCount];

type InputChunks = ChunkOf50<Input>;

type ChunkCalculation<
  C,
  LastPosition extends number,
  ZeroCount extends number,
> = C extends [infer C extends string[], ...infer Rest]
  ? GetOnlyZeroPositions<C, LastPosition, ZeroCount> extends [
      infer L extends number,
      infer R extends number,
    ]
    ? ChunkCalculation<Rest, L, R>
    : never
  : ZeroCount;

type ZeroPositionCount = ChunkCalculation<InputChunks, 50, 0>;

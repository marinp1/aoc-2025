import type { EXAMPLE } from "./example";
import type { INPUT } from "./input";
import type { SplitStringByChar } from "#types/string-utils";
import type { GreaterThanOrEqual } from "#types/comparisons";
import type { Sum } from "#types/sum";
import type { ChunkOf50 } from "#types/chunk-50";
import type { SumArray } from "#types/array-utils";

type Input = INPUT;

type SplitInput = SplitStringByChar<Input, "\n\n">;

type Fresh = SplitStringByChar<SplitInput[0], "\n">;
type IngredientList = SplitStringByChar<SplitInput[1], "\n">;

type ParseFresh<F, Res extends any[] = []> = F extends [
  infer Head extends string,
  ...infer Rest,
]
  ? ParseFresh<Rest, [...Res, SplitStringByChar<Head, "-">]>
  : Res;

type ParsedFresh = ParseFresh<Fresh>;

type IsFresh<Ingredient extends string, FreshList> = FreshList extends [
  [infer S extends string, infer E extends string],
  ...infer Rest,
]
  ? [
      GreaterThanOrEqual<Ingredient, S>,
      GreaterThanOrEqual<E, Ingredient>,
    ] extends [true, true]
    ? true
    : IsFresh<Ingredient, Rest>
  : false;

type CountFresh<
  Ingredients,
  FreshCount extends number = 0,
> = Ingredients extends [infer H extends string, ...infer Rest]
  ? IsFresh<H, ParsedFresh> extends true
    ? CountFresh<Rest, Sum<FreshCount, 1>>
    : CountFresh<Rest, FreshCount>
  : FreshCount;

type ChunkedIngredientList = ChunkOf50<IngredientList>;

type C01 = CountFresh<ChunkedIngredientList[0]>;
type C02 = CountFresh<ChunkedIngredientList[1]>;
type C03 = CountFresh<ChunkedIngredientList[2]>;
type C04 = CountFresh<ChunkedIngredientList[3]>;
type C05 = CountFresh<ChunkedIngredientList[4]>;
type C06 = CountFresh<ChunkedIngredientList[5]>;
type C07 = CountFresh<ChunkedIngredientList[6]>;
type C08 = CountFresh<ChunkedIngredientList[7]>;
type C09 = CountFresh<ChunkedIngredientList[8]>;
type C10 = CountFresh<ChunkedIngredientList[9]>;
type C11 = CountFresh<ChunkedIngredientList[10]>;
type C12 = CountFresh<ChunkedIngredientList[11]>;
type C13 = CountFresh<ChunkedIngredientList[12]>;
type C14 = CountFresh<ChunkedIngredientList[13]>;
type C15 = CountFresh<ChunkedIngredientList[14]>;
type C16 = CountFresh<ChunkedIngredientList[15]>;
type C17 = CountFresh<ChunkedIngredientList[16]>;
type C18 = CountFresh<ChunkedIngredientList[17]>;
type C19 = CountFresh<ChunkedIngredientList[18]>;
type C20 = CountFresh<ChunkedIngredientList[19]>;

type TotalFresh = SumArray<
  [
    C01,
    C02,
    C03,
    C04,
    C05,
    C06,
    C07,
    C08,
    C09,
    C10,
    C11,
    C12,
    C13,
    C14,
    C15,
    C16,
    C17,
    C18,
    C19,
    C20,
  ]
>;

import type { Sum } from "#types/sum";

type MTable = {
  // biome-ignore format: ignore array
  0: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  // biome-ignore format: ignore array
  1: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  // biome-ignore format: ignore array
  2: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18];
  // biome-ignore format: ignore array
  3: [0, 3, 6, 9, 12, 15, 18, 21, 24, 27];
  // biome-ignore format: ignore array
  4: [0, 4, 8, 12, 16, 20, 24, 28, 32, 36];
  // biome-ignore format: ignore array
  5: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45];
  // biome-ignore format: ignore array
  6: [0, 6, 12, 18, 24, 30, 36, 42, 48, 54];
  // biome-ignore format: ignore array
  7: [0, 7, 14, 21, 28, 35, 42, 49, 56, 63];
  // biome-ignore format: ignore array
  8: [0, 8, 16, 24, 32, 40, 48, 56, 64, 72];
  // biome-ignore format: ignore array
  9: [0, 9, 18, 27, 36, 45, 54, 63, 72, 81];
};

type SplitNumber<N extends number> = N extends keyof MTable
  ? [0, N]
  : `${N}` extends `${infer A extends number}${infer B extends number}`
    ? [A, B]
    : never;

type ReverseNumberString<
  A extends string | number,
  Res extends number[] = [],
> = `${A}` extends `${infer F extends number}${infer T}`
  ? ReverseNumberString<T, [F, ...Res]>
  : Res;

type SimpleMultiply<A extends number, B extends number> = A extends keyof MTable
  ? MTable[A][B]
  : never;

type Factorise<
  N extends number,
  T extends string = ``,
> = `${N}${T}` extends `${infer N1 extends number}` ? N1 : never;

type MultiplyPart<
  A extends number,
  B,
  C extends number = 0,
  D extends string = ``,
  R extends number = 0,
> = B extends [infer B1 extends keyof MTable, ...infer BR]
  ? Sum<SimpleMultiply<B1, A>, C> extends infer Next extends number
    ? SplitNumber<Next> extends [
        infer Carry extends number,
        infer Left extends number,
      ]
      ? MultiplyPart<A, BR, Carry, `${D}0`, Sum<R, Factorise<Left, D>>>
      : never
    : never
  : Sum<Factorise<C, D>, R>;

type MultiplyArrayPart<
  A,
  B extends number[],
  D extends string = ``,
  Res extends number = 0,
> = A extends [infer A1 extends number, ...infer AR]
  ? MultiplyPart<A1, B, 0, D> extends infer PM extends number
    ? MultiplyArrayPart<AR, B, `${D}0`, Sum<Res, PM>>
    : never
  : Res;

export type Multiply<A extends number, B extends number> = [
  ReverseNumberString<A>,
  ReverseNumberString<B>,
] extends [infer AParts extends number[], infer BParts extends number[]]
  ? MultiplyArrayPart<AParts, BParts>
  : never;

export type MultiplyArray<
  T extends readonly number[],
  S extends number = 1,
> = T extends []
  ? S
  : T extends readonly [infer A extends number, ...infer Rest extends number[]]
    ? MultiplyArray<Rest, Multiply<A, S>>
    : never;

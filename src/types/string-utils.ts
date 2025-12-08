import type { GreaterThanWithStrings } from "./comparisons";
import type { ToCharArray } from "./conversion";
import type { DivideByTwo } from "#types/number-utils";

export type ReverseString<
  T extends string,
  Res extends string = "",
> = T extends ``
  ? Res
  : T extends `${infer F}${infer T}`
    ? ReverseString<T, `${F}${Res}`>
    : T;

export type PadStringEnd<
  A extends string | number,
  TargetLength extends number,
  PadChar extends string | number = `0`,
> = TargetLength extends ToCharArray<A>["length"]
  ? A
  : PadStringEnd<`${A}${PadChar}`, TargetLength, PadChar>;

export type PadStringStart<
  A extends string,
  TargetLength extends number,
  PadChar extends string = `0`,
> = TargetLength extends ToCharArray<A>["length"]
  ? A
  : PadStringStart<`${PadChar}${A}`, TargetLength, PadChar>;

export type PadNumberStringsEnd<
  A extends string,
  B extends string,
  ALen extends ToCharArray<A>["length"] = ToCharArray<A>["length"],
  BLen extends ToCharArray<B>["length"] = ToCharArray<B>["length"],
> = ALen extends BLen
  ? [A, B]
  : true extends GreaterThanWithStrings<`${ALen}`, `${BLen}`>
    ? [A, PadStringEnd<B, ALen>]
    : [PadStringEnd<A, BLen>, B];

export type PadNumberStringsStart<
  A extends string,
  B extends string,
  ALen extends ToCharArray<A>["length"] = ToCharArray<A>["length"],
  BLen extends ToCharArray<B>["length"] = ToCharArray<B>["length"],
> = ALen extends BLen
  ? [A, B]
  : true extends GreaterThanWithStrings<`${ALen}`, `${BLen}`>
    ? [A, PadStringStart<B, ALen>]
    : [PadStringStart<A, BLen>, B];

export type SplitStringByChar<
  T extends string,
  S extends string,
  U extends any[] = [],
> = 0 extends 1
  ? null
  : T extends ``
    ? U
    : T extends `${infer Head}${S}${infer Tail}`
      ? SplitStringByChar<Tail, S, [...U, Head]>
      : [...U, T];

export type SplitStringByWhiteSpace<
  T extends string,
  U extends any[] = [],
> = 0 extends 1
  ? null
  : T extends ``
    ? U
    : T extends `${infer Head} ${infer Tail}`
      ? Head extends ``
        ? SplitStringByWhiteSpace<Tail, U>
        : SplitStringByWhiteSpace<Tail, [...U, Head]>
      : [...U, T];

export type SplitStringByWhiteSpace2<
  T extends string,
  U extends any[] = [],
> = 0 extends 1
  ? null
  : T extends ``
    ? U
    : T extends `${infer Head extends number | ""} ${infer Tail}`
      ? Head extends ``
        ? SplitStringByWhiteSpace2<Tail, U>
        : SplitStringByWhiteSpace2<Tail, [...U, Head]>
      : T extends `${infer T2 extends number}`
        ? [...U, T2]
        : never;

export type Length<
  S extends string | number,
  Remaining extends string = `${S}`,
  L extends never[] = [],
> = Remaining extends ``
  ? L["length"]
  : Remaining extends `${string}${infer T extends string}`
    ? Length<S, T, [...L, never]>
    : never;

export type SplitString<
  S extends string,
  TargetLength extends number = DivideByTwo<Length<S>>[0],
  Out extends string = ``,
> = Length<Out> extends TargetLength
  ? Out
  : S extends `${infer Head extends string}${infer Rest extends string}`
    ? SplitString<Rest, TargetLength, `${Out}${Head}`>
    : never;

export type SplitStringToPartsOfLength<
  S extends string,
  TargetLength extends number,
  Out extends string = ``,
> = Length<Out> extends TargetLength
  ? Out
  : S extends `${infer Head extends string}${infer Rest extends string}`
    ? SplitString<Rest, TargetLength, `${Out}${Head}`>
    : never;

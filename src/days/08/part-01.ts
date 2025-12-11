import type { EXAMPLE } from "./example";
import type { SplitStringByChar } from "#types/string-utils";

type Input = EXAMPLE;

type SplitInput = SplitStringByChar<Input, "\n">;

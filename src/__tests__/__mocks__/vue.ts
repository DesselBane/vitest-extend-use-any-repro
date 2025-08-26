import { vi } from "vitest";
import type actual from "vue";

export const inject = vi.fn<typeof actual.inject>(() => {});
export const provide = vi.fn<typeof actual.provide>(() => {});

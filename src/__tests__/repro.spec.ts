import { it as itBase, vi, type Mock } from "vitest";
import { inject, provide } from "vue";

vi.mock("vue");

const it = itBase.extend<{
  injectSpy: Mock<typeof inject>;
  provideSpy: Mock<typeof provide>;
}>({
  injectSpy: async ({}, use) => {
    const spy = vi.mocked(inject);
    spy.mockReset();
    await use(spy);
  },
  provideSpy: async ({}, use) => {
    const spy = vi.mocked(provide);
    spy.mockReset();
    await use(spy);
  },
});

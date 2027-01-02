import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../App.vue";

describe("App", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("mostra a mensagem da API", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        json: () => Promise.resolve({ mensagem: "Olá do Tom Litúrgico" }),
      }),
    );
    const wrapper = mount(App);
    await flushPromises();
    expect(fetch).toHaveBeenCalledWith("/api/ola/");
    expect(wrapper.text()).toContain("Olá do Tom Litúrgico");
  });

  it("avisa quando a API está indisponível", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("rede")));
    const wrapper = mount(App);
    await flushPromises();
    expect(wrapper.text()).toContain("API indisponível");
  });
});

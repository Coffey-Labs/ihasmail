import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { client } from "@/jmap/client";
import { useSieve } from "@/store/sieve";
import { includedScript, newRule, rulesToSieve } from "@/lib/sieve/sieve";
import type { SieveScript } from "@/jmap/types";

/**
 * #77: saving filters switched out of office off, and turning out of office
 * on switched the filters off. Both are one active Sieve script, and the
 * server's script and ours took turns being it.
 */

const rules = [newRule({ name: "Newsletters" })];
const s = (id: string, name: string, isActive: boolean): SieveScript => ({ id, name, isActive, blobId: `blob-${id}` }) as SieveScript;

/** A server with these scripts, recording what gets written. */
function server(scripts: SieveScript[], contents: Record<string, string>) {
  const written: Array<{ content: string; activate: unknown }> = [];
  let pending = "";
  vi.spyOn(client, "upload").mockImplementation(async (_a, blob: Blob) => {
    pending = await blob.text();
    return { blobId: "up", type: "application/sieve", size: pending.length } as never;
  });
  vi.spyOn(client, "fetchBlobText").mockImplementation(async (_a, blobId: string) => contents[blobId.slice(5)] ?? "");
  vi.spyOn(client, "call").mockImplementation(async (method: string, args: Record<string, unknown>) => {
    if (method === "SieveScript/get") return { list: scripts } as never;
    if (method === "SieveScript/set") {
      written.push({ content: pending, activate: args.onSuccessActivateScript });
      const id = (args.update ? Object.keys(args.update as object)[0] : "new")!;
      contents[id] = pending;
      for (const x of scripts) x.isActive = x.id === (args.onSuccessActivateScript === "#s" ? "new" : args.onSuccessActivateScript);
      if (!args.update) scripts.push(s("new", "ihasmail", true));
      return (args.update ? { updated: { [id]: null } } : { created: { s: { id: "new" } } }) as never;
    }
    throw new Error(`unexpected ${method}`);
  });
  return written;
}

beforeEach(() => {
  useSieve.setState({ accountId: "a1", available: true, scripts: [], contents: {}, loading: false, error: null });
});
afterEach(() => vi.restoreAllMocks());

describe("the rule editor", () => {
  it("does not mistake the server's out of office script for a hand-written one", () => {
    useSieve.setState({ scripts: [s("v", "managed", true)], contents: { v: 'require ["vacation"];\nvacation "away";\n' } });
    const { script, rules } = useSieve.getState().rules();
    expect(script).toBeNull();
    expect(rules).toEqual([]);
  });

  it("saves filters that run the server's script, so out of office stays on", async () => {
    const written = server([s("v", "managed", true)], { v: "" });
    await useSieve.getState().load();
    await useSieve.getState().saveRules(rules);
    expect(includedScript(written[0]!.content)).toBe("managed");
  });

  it("says when the server's script took over from ours", () => {
    useSieve.setState({ scripts: [s("v", "vacation", true), s("i", "ihasmail", false)] });
    expect(useSieve.getState().filtersSwitchedOff()).toBe(true);
    useSieve.setState({ scripts: [s("v", "vacation", false), s("i", "ihasmail", true)] });
    expect(useSieve.getState().filtersSwitchedOff()).toBe(false);
  });
});

describe("after out of office changes", () => {
  it("puts the filters back on, running out of office, on 0.16 and 1.0", async () => {
    // What turning it on there does: the server's script becomes the active one.
    const written = server([s("v", "vacation", true), s("i", "ihasmail", false)], { v: "", i: rulesToSieve(rules) });
    await useSieve.getState().keepFiltersOn(true, true);
    expect(written).toHaveLength(1);
    expect(written[0]!.activate).toBe("i");
    expect(includedScript(written[0]!.content)).toBe("vacation");
    expect(useSieve.getState().vacationRunsThroughFilters()).toBe(true);
  });

  it("stops running it when out of office is turned off there", async () => {
    const written = server([s("v", "vacation", false), s("i", "ihasmail", true)], { v: "", i: rulesToSieve(rules, "vacation") });
    await useSieve.getState().keepFiltersOn(false, true);
    expect(includedScript(written[0]!.content)).toBeNull();
    expect(useSieve.getState().vacationRunsThroughFilters()).toBe(false);
  });

  it("writes nothing on 1.2 when ours already runs the managed script", async () => {
    const written = server([s("m", "managed", false), s("i", "ihasmail", true)], { m: "", i: rulesToSieve(rules, "managed") });
    await useSieve.getState().keepFiltersOn(false, true);
    expect(written).toHaveLength(0);
  });

  it("leaves filters someone switched off themselves alone", async () => {
    const written = server([s("v", "vacation", true), s("i", "ihasmail", false)], { v: "", i: rulesToSieve(rules) });
    await useSieve.getState().keepFiltersOn(true, false);
    expect(written).toHaveLength(0);
  });

  it("refuses to rewrite a filter script it could not read whole", async () => {
    const written = server([s("v", "vacation", true), s("i", "ihasmail", false)], { v: "", i: rulesToSieve(rules).slice(0, 120) });
    await expect(useSieve.getState().keepFiltersOn(true, true)).rejects.toThrow(/could not be read/);
    expect(written).toHaveLength(0);
  });
});

import { describe, expect, it } from "vitest";
import { includedScript, includeFor, isServerScript, newRule, rulesToSieve, scriptDamage, serverScriptOf, sieveToRules } from "../sieve";

/**
 * #77: filters and out of office switched each other off, because both want
 * to be the one active Sieve script. Ours now runs the server's with
 * `include`. These pin what gets written, and when.
 */

const rules = [newRule({ id: "r1", name: "One" }), newRule({ id: "r2", name: "Off", enabled: false }), newRule({ id: "r3", name: "Three", actions: [{ type: "markread" }] })];
const script = (name: string, isActive: boolean) => ({ name, isActive });

describe("finding the server's script", () => {
  it("knows both generations by name, and only those", () => {
    expect(isServerScript({ name: "managed" })).toBe(true);
    expect(isServerScript({ name: "vacation" })).toBe(true);
    expect(isServerScript({ name: "ihasmail" })).toBe(false);
    expect(isServerScript({ name: "my-own" })).toBe(false);
  });

  it("prefers 1.2's managed script", () => {
    expect(serverScriptOf([script("vacation", false), script("managed", true)])?.name).toBe("managed");
    expect(serverScriptOf([script("ihasmail", true)])).toBeNull();
  });
});

describe("writing the include", () => {
  it("puts it first, behind its own require, and reads back the same rules", () => {
    const out = rulesToSieve(rules, "managed");
    expect(out).toContain('require ["fileinto", "imap4flags", "include"];');
    expect(out.indexOf('include :personal :optional "managed";')).toBeLessThan(out.indexOf("\n# rule:"));
    expect(sieveToRules(out)).toEqual(rules);
    expect(includedScript(out)).toBe("managed");
  });

  it("writes nothing extra without one", () => {
    expect(rulesToSieve(rules, null)).toBe(rulesToSieve(rules));
    expect(includedScript(rulesToSieve(rules))).toBeNull();
  });

  it("keeps out of office running when every rule is gone", () => {
    const out = rulesToSieve([], "vacation");
    expect(includedScript(out)).toBe("vacation");
    expect(sieveToRules(out)).toEqual([]);
    expect(scriptDamage(out)).toBeNull();
  });
});

describe("deciding whether to include it", () => {
  it("always includes 1.2's managed script, which also carries the server's mail rules", () => {
    expect(includeFor([script("managed", false)], undefined)).toBe("managed");
    expect(includeFor([script("managed", false)], undefined, false)).toBe("managed");
  });

  it("includes 0.16 and 1.0's vacation script only while out of office is on", () => {
    // Turning it off there leaves the reply in the script, so an include that
    // stayed would go on answering mail.
    expect(includeFor([script("vacation", true)], undefined, false)).toBeNull();
    expect(includeFor([script("vacation", false)], undefined, true)).toBe("vacation");
  });

  it("reads 'on' from the server's script being active, or from ours already running it", () => {
    expect(includeFor([script("vacation", true)], undefined)).toBe("vacation");
    expect(includeFor([script("vacation", false)], rulesToSieve(rules))).toBeNull();
    expect(includeFor([script("vacation", false)], rulesToSieve(rules, "vacation"))).toBe("vacation");
  });

  it("has nothing to include before the server has written anything", () => {
    expect(includeFor([], undefined, true)).toBeNull();
  });
});

describe("a script with an include, cut short", () => {
  it("leaves the intact one alone at every length it can have", () => {
    for (let n = 0; n <= rules.length; n++) expect(scriptDamage(rulesToSieve(rules.slice(0, n), "managed"))).toBeNull();
  });

  it("catches a cut at every offset, as it does without one", () => {
    // Rules that need the same extensions, so each shorter script is a prefix
    // of the longer one: the ends of complete rule blocks are the cuts nothing
    // in the bytes can tell from a shorter script, as in sieve-overwrite.test.ts.
    const same = [newRule({ id: "r1", name: "One" }), newRule({ id: "r2", name: "Off", enabled: false }), newRule({ id: "r3", name: "Three" })];
    const full = rulesToSieve(same, "managed");
    const safe = new Set<number>([rulesToSieve([]).length]); // just the header line: the residual the existing walk accepts too
    for (let n = 0; n <= same.length; n++) safe.add(rulesToSieve(same.slice(0, n), "managed").length);
    let missed = 0;
    for (let at = 1; at < full.length; at++) if (!scriptDamage(full.slice(0, at)) && !safe.has(at)) missed++;
    expect(missed).toBe(0);
  });

  it("still catches the cut just after the include, where the rules should start", () => {
    // Read alone, that could pass for a script with no rules.
    const full = rulesToSieve(rules, "managed");
    const cut = full.slice(0, full.indexOf("\n# rule:") + 1);
    expect(scriptDamage(cut)).toBeTruthy();
  });
});

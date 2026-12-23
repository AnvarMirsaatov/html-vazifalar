import assert from "node:assert/strict";
import type { Page } from "playwright-core";

// Drive the example with real keyboard events. Check accessible control states
// without exposing the shadow tree or adding test-only hooks to the website.
export async function checkControls(page: Page) {
  const session = await page.context().newCDPSession(page);
  const read = async () =>
    (await session.send("Accessibility.getFullAXTree")).nodes;
  const key = (name: string) => page.keyboard.press(name);
  const url = page.url();
  await page.locator("main summary").focus();
  for (const value of ["Ali", "Vali", "123456", "21"]) {
    await key("Tab");
    await page.keyboard.type(value);
  }
  await key("Tab");
  await key("Space");
  await key("Tab");
  await key("b");
  await key("Tab");
  await key("Space");

  const filled = await read();
  assert(
    filled.some((n) => n.role?.value === "textbox" && n.value?.value === "Ali"),
  );
  assert(
    filled.some(
      (n) => n.role?.value === "combobox" && n.value?.value === "Backend",
    ),
  );
  for (const role of ["checkbox", "radio"]) {
    assert(
      filled.some(
        (n) =>
          n.role?.value === role &&
          n.properties?.some(
            (p) => p.name === "checked" && p.value.value === "true",
          ),
      ),
    );
  }
  for (let i = 0; i < 4; i++) await key("Tab");
  await key("Enter");
  assert(
    (await read()).some((n) => n.name?.value?.includes("Forma tekshirildi")),
  );
  assert.equal(page.url(), url);
  await key("Tab");
  await key("Enter");
  const reset = await read();
  assert(
    reset.some(
      (n) => n.role?.value === "combobox" && n.value?.value === "Frontend",
    ),
  );
  assert(
    !reset.some(
      (n) =>
        n.value?.value === "Ali" ||
        n.name?.value?.includes("Forma tekshirildi"),
    ),
  );
  await session.detach();
}

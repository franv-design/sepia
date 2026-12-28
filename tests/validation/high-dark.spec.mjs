import { chooseScheme } from "./public-scheme.mjs"
import { test, expect } from "@playwright/test"

const dark = "rgb(12, 10, 8)"
const card = "rgb(55, 46, 37)"
const blue = "rgb(210, 235, 254)"
const hc = page => page.getByRole("checkbox", { name: "High Contrast", exact: true })
const progression = {
  secondary: ["rgb(70, 47, 22)", "rgb(251, 250, 249)", "rgb(97, 65, 31)", "rgb(249, 242, 236)"],
  destructive: ["rgb(102, 38, 26)", "rgb(250, 237, 235)", "rgb(131, 49, 33)", "rgb(250, 237, 235)"],
  outline: ["rgba(0, 0, 0, 0)", "rgb(251, 250, 249)", "rgb(97, 65, 31)", "rgb(251, 250, 249)"],
}
const active = {
  default: ["rgb(245, 251, 255)", "rgb(0, 81, 143)"],
  secondary: ["rgb(16, 10, 5)", "rgb(206, 155, 100)"],
  destructive: ["rgb(16, 6, 4)", "rgb(228, 162, 149)"],
  outline: ["rgb(16, 10, 5)", "rgb(223, 190, 154)"],
  ghost: [dark, "rgb(231, 225, 218)"],
  link: ["rgb(144, 203, 249)", "rgba(0, 0, 0, 0)"],
}

for (const reducedMotion of ["reduce", "no-preference"]) {
  test("HC Dark pointer and references " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await page.goto("/lab/dark")
    await hc(page).click()
    await expect(page.locator("main")).toHaveCSS("background-color", dark)
    for (const [variant, [ink, fill]] of Object.entries(active)) {
      const row = page.locator('[data-row="' + variant + '"]')
      const button = row.locator("button:enabled")
      const colors = progression[variant]
      if (colors) {
        await page.mouse.move(0, 0)
        await expect(button).toHaveCSS("background-color", colors[0])
        await expect(button).toHaveCSS("color", colors[1])
      }
      await button.hover()
      if (colors) {
        for (const item of [button, row.locator('[data-sample="hover"]')]) {
          await expect(item).toHaveCSS("background-color", colors[2])
          await expect(item).toHaveCSS("color", colors[3])
          if (variant === "outline") await expect(item).toHaveCSS("border-top-color", fill)
        }
      }
      const box = await button.boundingBox()
      await page.mouse.down()
      try {
        for (const item of [button, row.locator('[data-sample="active"]')]) {
          await expect(item).toHaveCSS("box-shadow", "none")
          await expect(item).toHaveCSS("color", ink)
          if (variant === "link" || reducedMotion === "reduce") {
            await expect(item).toHaveCSS("background-color", fill)
          } else {
            await expect.poll(() => item.evaluate(el => {
              const face = getComputedStyle(el, "::before")
              return [face.backgroundColor, face.opacity, face.scale]
            })).toEqual([fill, "1", "0.96"])
          }
        }
        expect(await button.boundingBox()).toEqual(box)
      } finally { await page.mouse.up() }
    }
  })
}

test("HC Dark validation, reading, portal and forced colors", async ({ page }) => {
  await page.goto("/lab/dark")
  await hc(page).click()
  await page.getByRole("checkbox", { name: "Low Cognitive Load" }).click()
  await page.getByRole("button", { name: "Enviar mensaje" }).click()
  const draft = page.locator("textarea")
  await expect(draft).toBeFocused()
  await expect(draft).toHaveCSS("border-top-color", "rgb(228, 162, 149)")
  await expect(draft).toHaveCSS("outline-color", blue)
  await draft.fill("BR3")
  const trigger = page.getByRole("combobox")
  await trigger.press("Space")
  const list = page.getByRole("listbox")
  // BR.3 maps the dark High Contrast popover to --primitive-black.
  await expect(list).toHaveCSS("background-color", "rgb(0, 0, 0)")
  await expect(list).toHaveCSS("outline-width", "1px")
  await expect(list).toHaveAttribute("data-legibility", "enhanced")
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await page.emulateMedia({ forcedColors: "active" })
  const button = page.locator('[data-row="default"] button:enabled')
  await button.focus()
  await page.keyboard.down("Space")
  await expect(button).toHaveCSS("border-top-style", "dashed")
  await page.keyboard.up("Space")
  await hc(page).click()
  await expect(draft).toHaveValue("BR3")
})

test("Playground restores four mappings and isolates nested scopes", async ({ page }) => {
  await page.goto("/doc")
  const body = page.locator("body")
  const primary = page.locator("#button button.adaptive-button-default:enabled").first()
  await expect(primary).toHaveCSS("background-color", "rgb(0, 81, 143)")
  await hc(page).check()
  await expect(primary).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await page.emulateMedia({ colorScheme: "dark" })
  await chooseScheme(page, true)
  await expect(body).toHaveCSS("background-color", dark)
  await expect(primary).toHaveCSS("background-color", "rgb(144, 203, 249)")
  await hc(page).focus()
  await page.emulateMedia({ colorScheme: "light" })
  await expect(hc(page)).toBeFocused()
  await expect(body).toHaveCSS("background-color", dark)
  const nested = await primary.evaluate(el => {
    const host = document.createElement("section")
    el.parentElement.append(host)
    const result = []
    let parent = host
    for (const [scheme, contrast] of [["", "standard"], ["", "high"], ["data-standard-light", "high"], ["data-adaptive-scheme", "high"]]) {
      const node = document.createElement("div")
      if (scheme) node.setAttribute(scheme, scheme === "data-standard-light" ? "" : "dark")
      node.dataset.contrast = contrast
      node.style.backgroundColor = "var(--primary)"
      parent.append(node)
      result.push(getComputedStyle(node).backgroundColor)
      parent = node
    }
    host.remove()
    return result
  })
  expect(nested).toEqual(["rgb(19, 139, 231)", "rgb(144, 203, 249)", "rgb(0, 60, 107)", "rgb(144, 203, 249)"])
  await hc(page).uncheck()
  await expect(body).toHaveCSS("background-color", card)
  await expect(primary).toHaveCSS("background-color", "rgb(19, 139, 231)")
  await page.emulateMedia({ colorScheme: "light" })
  await chooseScheme(page, false)
  await expect(primary).toHaveCSS("background-color", "rgb(0, 81, 143)")
})

test("HC Dark combined selection states survive contrast changes", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" })
  await page.goto("/doc")
  await chooseScheme(page, true)
  await hc(page).check()
  for (const id of ["check-invalid", "radio-weekly", "switch-default"]) {
    const control = page.locator("#" + id)
    await control.click()
    await expect(control).toBeChecked()
    await expect(control).toHaveCSS("background-color", blue)
    await expect(control).toHaveCSS("color", dark)
    await expect(control).toHaveCSS("box-shadow", /rgb\(43, 28, 13\).*4px/)
    if (id === "check-invalid") await expect(control).toHaveCSS("border-top-color", "rgb(228, 162, 149)")
    if (id === "switch-default") await expect(control.locator('[data-adaptive="switch-thumb"]')).toHaveCSS("background-color", dark)
    await page.mouse.down()
    await expect(control).toHaveCSS("box-shadow", /rgb\(70, 47, 22\).*4px/)
    await page.mouse.move(0, 0)
    await page.mouse.up()
    await hc(page).uncheck()
    await expect(control).toBeChecked()
    await hc(page).check()
    await expect(control).toBeChecked()
  }
})

test("HC Dark keyboard, invalid perimeter, expanded and disabled", async ({ page }) => {
  await page.goto("/lab/dark")
  await hc(page).click()
  await page.keyboard.press("Tab")
  for (const variant of Object.keys(progression)) {
    const row = page.locator('[data-row="' + variant + '"]')
    const button = row.locator("button:enabled")
    const [ink, fill] = active[variant]
    await row.locator("button").evaluateAll(items => items.forEach(el => {
      el.setAttribute("aria-invalid", "true")
      if (el.dataset.variant === "outline") el.setAttribute("aria-expanded", "true")
    }))
    await expect(row.locator("button:disabled")).toHaveCSS("color", "rgb(202, 189, 175)")
    await button.focus()
    for (const reducedMotion of ["no-preference", "reduce"]) {
      await page.emulateMedia({ reducedMotion })
      await page.keyboard.down("Space")
      try {
        await expect(button).toHaveCSS("outline-color", blue)
        await expect(button).toHaveCSS("outline-style", "solid")
        await expect(button).toHaveCSS("border-top-color", "rgb(228, 162, 149)")
        await expect(button).toHaveCSS("color", ink)
        if (reducedMotion === "reduce") await expect(button).toHaveCSS("background-color", fill)
        else {
          await expect(button).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
          await expect.poll(() => button.evaluate(el => {
            const face = getComputedStyle(el, "::before")
            return [face.backgroundColor, face.opacity, face.scale]
          })).toEqual([fill, "1", "0.96"])
        }
      } finally { await page.keyboard.up("Space") }
      if (variant === "outline") await expect(button).toHaveCSS("background-color", progression.outline[2])
    }
  }
})

test.describe("HC Dark touch", () => {
  test.use({ hasTouch: true })
  test("pressed face and ink", async ({ page }) => {
    await page.goto("/lab/dark")
    await hc(page).tap()
    const session = await page.context().newCDPSession(page)
    for (const variant of Object.keys(progression)) {
      const button = page.locator('[data-row="' + variant + '"] button:enabled')
      await button.scrollIntoViewIfNeeded()
      const { x, y, width, height } = await button.boundingBox()
      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart", touchPoints: [{ x: x + width / 2, y: y + height / 2 }],
      })
      try {
        await expect(button).toHaveCSS("color", active[variant][0])
        await expect.poll(() => button.evaluate(el => {
          const face = getComputedStyle(el, "::before")
          return [face.backgroundColor, face.opacity]
        })).toEqual([active[variant][1], "1"])
      } finally { await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }) }
    }
  })
})

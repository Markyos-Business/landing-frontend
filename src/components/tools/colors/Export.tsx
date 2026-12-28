import { useState } from "react";
import { Icon } from "@/components/ui/primitives/Icon";
import type { Locale } from "@/lib/i18n/locales";
import { bucketOf, toCss, toList, formatColor, type ColorFormat } from "@/lib/tools/colors/engine";
import { DESCRIPTIONS } from "@/lib/tools/colors/content";
import { track } from "./events";

async function draw(colors: string[], locale: Locale, url: string, format: ColorFormat) {
  const ar = locale === "ar";
  const logo = new Image();
  logo.src = ar ? "/brand/markyos-lockup-ar.svg" : "/brand/markyos-lockup.svg";
  const family = getComputedStyle(document.body).fontFamily;
  await Promise.all([logo.decode(), document.fonts.load("500 26px " + family, ar ? "أزرق" : "Blue")]);
  await document.fonts.ready;
  const sheet = document.createElement("canvas");
  const cellWidth = Math.max(296, Math.floor(1480 / colors.length));
  sheet.width = cellWidth * colors.length + 120;
  sheet.height = 1000;
  const ctx = sheet.getContext("2d");
  if (!ctx) throw Error("canvas");
  const width = ar ? 206 : 259;
  ctx.drawImage(logo, ar ? sheet.width - 60 - width : 60, 59, width, 50);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, sheet.width, sheet.height);
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = "rgb(9 9 11)";
  ctx.fillRect(0, 0, sheet.width, sheet.height);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "white";
  ctx.font = "500 30px " + family;
  ctx.textAlign = ar ? "left" : "right";
  ctx.direction = ar ? "rtl" : "ltr";
  ctx.fillText(ar ? "لوحة ألوان العلامة" : "Brand color palette", ar ? 60 : sheet.width - 60, 95);
  colors.forEach((color, i) => {
    const x = 60 + (ar ? colors.length - 1 - i : i) * cellWidth;
    ctx.fillStyle = color;
    ctx.fillRect(x, 166, cellWidth, 405);
    ctx.textAlign = "center";
    ctx.direction = "ltr";
    ctx.fillStyle = "white";
    ctx.font = (format === "hex" ? "600 34px " : "600 21px ") + family;
    ctx.fillText(formatColor(color, format), x + cellWidth / 2, 641, 274);
    ctx.direction = ar ? "rtl" : "ltr";
    ctx.fillStyle = "rgb(204 204 211)";
    ctx.font = "500 24px " + family;
    let line = "",
      y = 704;
    for (const word of DESCRIPTIONS[bucketOf(color)][locale].split(" ")) {
      const next = line ? line + " " + word : word;
      if (ctx.measureText(next).width > 266 && line) {
        ctx.fillText(line, x + cellWidth / 2, y);
        line = word;
        y += 37;
      } else line = next;
    }
    ctx.fillText(line, x + cellWidth / 2, y);
  });
  ctx.direction = "ltr";
  ctx.font = "500 25px " + family;
  ctx.fillText(url, sheet.width / 2, 944);
  return sheet;
}

export function Export({
  format: codeFormat,
  colors,
  locale,
  copy,
  url,
  notify,
}: {
  format: ColorFormat;
  colors: string[];
  locale: Locale;
  url: string;
  copy: (value: string, kind: ColorFormat | "css") => Promise<void>;
  notify: (message: string) => void;
}) {
  const ar = locale === "ar";
  const [busy, setBusy] = useState(false);
  async function download(format: "png" | "pdf") {
    setBusy(true);
    try {
      const sheet = await draw(colors, locale, url, codeFormat);
      if (format === "png") {
        const link = document.createElement("a");
        link.download = "markyos-palette.png";
        link.href = sheet.toDataURL("image/png");
        link.click();
      } else {
        sheet.className = "ct-print";
        document.body.append(sheet);
        const cleanup = () => sheet.remove();
        window.addEventListener("afterprint", cleanup, { once: true });
        try {
          window.print();
        } catch (error) {
          cleanup();
          throw error;
        }
      }
      track("result_downloaded", format);
    } catch {
      notify(ar ? "تعذّر التصدير. حاول مرة أخرى." : "Export failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="ct-actions ct-export">
      <button onClick={() => copy(toList(colors.map((c) => formatColor(c, codeFormat))), codeFormat)}>
        <Icon name="copy" />
        {ar ? "نسخ" : "Copy"} {codeFormat.toUpperCase()}
      </button>
      <button onClick={() => copy(toCss(colors, codeFormat), "css")}>
        <Icon name="copy" />
        {ar ? "نسخ CSS" : "Copy CSS"}
      </button>
      <button disabled={busy} className="ct-primary" onClick={() => download("png")}>
        <Icon name="image" />
        {ar ? "تنزيل PNG" : "Download PNG"}
      </button>
      <button disabled={busy} onClick={() => download("pdf")}>
        <Icon name="filePdf" />
        {ar ? "طباعة PDF" : "Print PDF"}
      </button>
    </div>
  );
}

import { expect, test } from "@playwright/test";

const SITE = "https://portfolio.agranadosb.com/";
const POST = {
  en: {
    path: "/blog/nobody-misses-the-abacus/",
    title: "Nobody misses the abacus",
    book: "From the Abacus to the Digital Revolution",
    closing: "That's why we develop using AI",
  },
  es: {
    path: "/es/blog/nadie-echa-de-menos-el-abaco/",
    title: "Nadie echa de menos el ábaco",
    book: "Del ábaco a la revolución digital",
    closing: "Por ello desarrollamos con IA",
  },
};

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the served HTML lists the posts and links to each one", async ({ page }) => {
    for (const { blog, language } of [
      { blog: "/blog/", language: "en" as const },
      { blog: "/es/blog/", language: "es" as const },
    ]) {
      await page.goto(blog);

      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.getByRole("heading", { level: 1, name: "Blog." })).toBeVisible();
      await expect(page.getByRole("link", { name: POST[language].title })).toHaveAttribute(
        "href",
        POST[language].path,
      );
      await expect(page.locator("cite").first()).toHaveText(POST[language].book);
    }
  });

  test("the served HTML shows the whole post", async ({ page }) => {
    for (const language of ["en", "es"] as const) {
      const post = POST[language];
      await page.goto(post.path);

      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
      await expect(page.locator(".post__body p")).toHaveCount(4);
      await expect(page.locator(".post__body cite")).toHaveText(post.book);
      await expect(page.locator(".post__body p").last()).toContainText(post.closing);
      await expect(page.locator("time")).toHaveAttribute("datetime", "2026-11-29");
    }
  });
});

test("each post declares its translation and the rail links to it", async ({ page }) => {
  for (const { language, other, readInOther } of [
    { language: "en" as const, other: "es" as const, readInOther: "Leer en español" },
    { language: "es" as const, other: "en" as const, readInOther: "Read in English" },
  ]) {
    await page.goto(POST[language].path);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new URL(POST[language].path, SITE).href,
    );
    for (const version of ["en", "es"] as const) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${version}"]`)).toHaveAttribute(
        "href",
        new URL(POST[version].path, SITE).href,
      );
    }
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      "href",
      new URL(POST.en.path, SITE).href,
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.getByRole("link", { name: readInOther })).toHaveAttribute(
      "href",
      POST[other].path,
    );
  }
});

test("the JSON-LD describes the post as a schema.org BlogPosting", async ({ page }) => {
  await page.goto(POST.es.path);

  const posting = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "",
  );

  expect(posting).toMatchObject({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: POST.es.title,
    datePublished: "2026-11-29",
    inLanguage: "es",
    url: new URL(POST.es.path, SITE).href,
    author: { "@type": "Person", name: "Alejandro Granados", url: `${SITE}es/` },
  });
  expect(posting.description).toContain(POST.es.book);
});

test("on the blog, the rail marks the blog and leads back to the home's sections", async ({
  page,
}) => {
  await page.goto(POST.en.path);

  await expect(page.locator(".rail").getByRole("link", { name: "Blog" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.locator(".rail").getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/#experiencia$/);
  await expect(page.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();

  await page.goto("/es/blog/");
  await expect(page.locator(".rail").getByRole("link", { name: "Blog" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByRole("link", { name: "Read in English" })).toHaveAttribute(
    "href",
    "/blog/",
  );
});

test("a card's whole surface opens its post", async ({ page }) => {
  await page.goto("/blog/");

  const card = page.locator(".post-card").first();
  const box = await card.boundingBox();
  if (!box) throw new Error("The post card is not on screen");
  await page.mouse.click(box.x + box.width - 12, box.y + box.height - 12);
  await expect(page).toHaveURL(POST.en.path);
});

test("on the narrowest phones every rail item fits the bar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(POST.en.path);

  const rail = page.locator(".rail");
  const { clientWidth, scrollWidth } = await rail.evaluate((bar) => ({
    clientWidth: bar.clientWidth,
    scrollWidth: bar.scrollWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  await expect(rail.getByRole("link", { name: "Blog" })).toBeInViewport({ ratio: 1 });
});

test("an unknown post answers with the not-found page of its language", async ({ page }) => {
  for (const { path, language, heading } of [
    {
      path: "/blog/does-not-exist/",
      language: "en",
      heading: "No adapter answers at this address.",
    },
    {
      path: "/es/blog/no-existe/",
      language: "es",
      heading: "Ningún adaptador responde a esta dirección.",
    },
  ]) {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
});

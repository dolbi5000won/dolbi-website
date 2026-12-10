import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Keep the checks on the real app schema without adding a test runner.
function loadSource(url) {
  const code = ts.transpileModule(readFileSync(url, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: fileURLToPath(url),
  }).outputText;
  const exports = {};
  const require = createRequire(url);
  const resolve = (specifier) => specifier.startsWith(".")
    ? loadSource(new URL(specifier + ".ts", url))
    : require(specifier);
  new Function("exports", "require", code)(exports, resolve);
  return exports;
}

const source = (path) => loadSource(new URL("../src/lib/" + path + ".ts", import.meta.url));
const { inquirySchema } = source("validation/inquiry");
const { getPublicWorks } = source("content/studio/portfolio");
const { studioInquiryHref } = source("content/studio/services");

const base = {
  name: "테스트",
  email: "test@example.com",
  phone: "010-1234-5678",
  subject: "도입 상담",
  message: "업무자동화 도입을 상담하고 싶습니다.",
  privacy_consent: true,
};
const existing = { ...base, inquiry_type: "development" };
const video = { ...base, phone: "", subject: "", inquiry_type: "video_production", production_type: "long-form" };

for (const inquiry_type of ["enterprise_automation", "development", "education", "general"]) {
  assert.ok(inquirySchema.safeParse({ ...base, inquiry_type }).success);
}
assert.equal(inquirySchema.safeParse({ ...existing, phone: "" }).success, false);
assert.equal(inquirySchema.safeParse({ ...existing, subject: "one\r\ntwo" }).success, false);
assert.equal(inquirySchema.safeParse({ ...existing, website: "test" }).success, false);
assert.ok(inquirySchema.safeParse(video).success);
assert.ok(inquirySchema.safeParse({
  ...video, phone: undefined, budget: "50-to-100", due_date: "2027-01-02", reference_url: "https://example.com/video",
}).success);
for (const invalid of [
  { production_type: "" }, { production_type: "unknown" }, { budget: "other" },
  { due_date: "2027-02-30" }, { reference_url: "javascript:alert(1)" },
  { privacy_consent: false }, { phone: "invalid" },
]) {
  assert.equal(inquirySchema.safeParse({ ...video, ...invalid }).success, false);
}
assert.equal(studioInquiryHref("long-form"), "/contact?type=video_production&productionType=long-form#inquiry");

const fixture = {
  id: "fixture", title: "Fixture", description: "Test only",
  category: "long-form", platform: "youtube", productionType: "sample",
  thumbnail: "/studio/fixture.webp", aspectRatio: "16:9", videoId: "fixture1234",
  videoUrl: "https://www.youtube.com/watch?v=fixture1234", published: true, featured: false, sortOrder: 1,
};
assert.deepEqual(getPublicWorks(), []);
assert.deepEqual(getPublicWorks([fixture, fixture]), [fixture]);
assert.deepEqual(getPublicWorks([fixture, { ...fixture, id: "first", sortOrder: 0 }]).map(({ id }) => id), ["first", "fixture"]);
for (const invalid of [
  { published: false }, { videoId: "bad" }, { videoUrl: "invalid" },
  { videoUrl: "https://youtube.com.example.org/watch?v=fixture1234" },
  { videoUrl: "https://youtu.be/otherVideo1" }, { thumbnail: "/studio/../private.png" },
]) {
  assert.deepEqual(getPublicWorks([{ ...fixture, ...invalid }]), []);
}
assert.equal(getPublicWorks([{
  ...fixture, platform: "instagram", videoUrl: "https://www.instagram.com/reel/fixture/",
}]).length, 1);

console.log("Inquiry validation and studio portfolio checks passed.");

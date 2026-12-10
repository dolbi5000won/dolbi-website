import { z } from "zod";
import { STUDIO_PRODUCTION_TYPES } from "../content/studio/services";

export const VIDEO_BUDGET_OPTIONS = [
  ["under-50", "50만원 미만"],
  ["50-to-100", "50만원 이상 ~ 100만원 미만"],
  ["100-to-300", "100만원 이상 ~ 300만원 미만"],
  ["300-plus", "300만원 이상"],
  ["discuss", "협의 후 결정"],
] as const;

const productionType = z.enum(STUDIO_PRODUCTION_TYPES.map(({ value }) => value));
const budget = z.enum(VIDEO_BUDGET_OPTIONS.map(([value]) => value));
const phone = z.string().trim().min(7).max(30).regex(/^[0-9+\- ()]+$/);
const subject = z.string().trim().min(1).max(200).regex(/^[^\u0000-\u001f\u007f]+$/u);

export const INQUIRY_TYPE_OPTIONS = [
  {
    value: "enterprise_automation",
    label: "기업 도입 상담 (업무자동화)",
  },
  {
    value: "development",
    label: "개발 프로젝트 상담",
  },
  {
    value: "education",
    label: "교육 문의",
  },
  {
    value: "general",
    label: "일반 문의",
  },
  { value: "video_production", label: "영상 콘텐츠 제작" },
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "이름을 입력해 주세요.")
    .max(100, "이름은 100자 이하여야 합니다."),
  company: z
    .string()
    .trim()
    .max(200, "회사명은 200자 이하여야 합니다.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("올바른 이메일을 입력해 주세요.")
    .max(255),
  phone: z.string().trim().optional(),
  inquiry_type: z.enum(INQUIRY_TYPE_OPTIONS.map(({ value }) => value)),
  subject: z.string().optional(),
  production_type: z.string().optional(),
  budget: z.string().optional(),
  due_date: z.string().optional(),
  reference_url: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "문의 내용을 10자 이상 입력해 주세요.")
    .max(5000, "문의 내용은 5000자 이하여야 합니다."),
  privacy_consent: z.literal(true, {
    error: "개인정보 수집·이용에 동의해 주세요.",
  }),
  website: z.string().max(0, "스팸으로 감지되었습니다.").optional(),
}).superRefine((data, ctx) => {
  const isVideo = data.inquiry_type === "video_production";
  function issue(path: string, message: string) {
    ctx.addIssue({ code: "custom", path: [path], message });
  }

  if ((!isVideo || data.phone) && !phone.safeParse(data.phone).success) {
    issue("phone", "연락처 형식을 확인해 주세요.");
  }
  if (!isVideo) {
    if (!subject.safeParse(data.subject).success) issue("subject", "제목을 200자 이내의 한 줄로 입력해 주세요.");
    return;
  }

  if (!productionType.safeParse(data.production_type).success) issue("production_type", "영상 제작 유형을 선택해 주세요.");
  if (data.budget && !budget.safeParse(data.budget).success) issue("budget", "예상 제작 예산을 확인해 주세요.");
  if (data.due_date && !z.iso.date().safeParse(data.due_date).success) issue("due_date", "희망 납기일을 확인해 주세요.");
  if (data.reference_url && !z.url({ protocol: /^https?$/ }).max(2048).safeParse(data.reference_url).success) {
    issue("reference_url", "HTTP 또는 HTTPS 영상 주소를 입력해 주세요.");
  }
});

export type InquiryInput = z.infer<typeof inquirySchema>;

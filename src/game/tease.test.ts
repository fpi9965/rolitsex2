import { describe, expect, it } from "vitest";
import type { Gender } from "@contracts/cards";
import {
  cardTeaser,
  doneLabel,
  heatCopy,
  skipLabel,
  spinLabel,
  timerCopy,
} from "./tease";

const genders: Gender[] = ["مذكر", "مؤنث"];

describe("إيحاءات الواجهة", () => {
  it("تفرّق صياغة الأزرار بين الزوجين في كل مرحلة", () => {
    for (const stage of [1, 2, 3, 4]) {
      expect(spinLabel(stage, "مذكر", false)).not.toEqual(spinLabel(stage, "مؤنث", false));
      expect(doneLabel(stage, "مذكر")).not.toEqual(doneLabel(stage, "مؤنث"));
      expect(skipLabel(stage, "مذكر")).not.toEqual(skipLabel(stage, "مؤنث"));
      for (const gender of genders) {
        expect(spinLabel(stage, gender, false).trim().length).toBeGreaterThan(0);
        expect(doneLabel(stage, gender).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("تعطي كل بطاقة إيحاءً قبل الكشف ويصعد مع المرحلة", () => {
    for (const stage of [1, 2, 3, 4]) {
      const male = new Set<string>();
      const female = new Set<string>();
      for (let seed = 0; seed < 4; seed += 1) {
        const he = cardTeaser(stage, "مذكر", seed);
        const she = cardTeaser(stage, "مؤنث", seed);
        expect(he).not.toEqual(she);
        male.add(he);
        female.add(she);
      }
      expect(male.size).toBe(4);
      expect(female.size).toBe(4);
    }
    expect(cardTeaser(1, "مذكر", 0)).not.toEqual(cardTeaser(4, "مذكر", 0));
  });

  it("تصعد عبارة اللهيب والثواني الأخيرة مع الحرارة والمرحلة", () => {
    expect(heatCopy(10, 1, "مذكر")).not.toEqual(heatCopy(90, 4, "مذكر"));
    expect(heatCopy(80, 4, "مذكر")).not.toEqual(heatCopy(80, 4, "مؤنث"));
    expect(timerCopy(1, "مؤنث", 40, false)).not.toEqual(timerCopy(4, "مؤنث", 2, false));
    expect(timerCopy(3, "مذكر", 2, false)).not.toEqual(timerCopy(3, "مؤنث", 2, false));
  });
});

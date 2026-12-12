import type { Gender } from "@contracts/cards";

type Line = Record<Gender, string>;

const spin: Record<number, Line> = {
  1: { مذكر: "أدر الهمس", مؤنث: "أديري الهمس" },
  2: { مذكر: "أدر اللمس", مؤنث: "أديري اللمس" },
  3: { مذكر: "أدر اللسان", مؤنث: "أديري اللسان" },
  4: { مذكر: "أدر الذروة", مؤنث: "أديري الذروة" },
};

const done: Record<number, Line> = {
  1: { مذكر: "أتممتها", مؤنث: "أتممتيها" },
  2: { مذكر: "لمستها", مؤنث: "لمستيها" },
  3: { مذكر: "ذقتها", مؤنث: "ذقتيها" },
  4: { مذكر: "بلغتها", مؤنث: "بلغتيها" },
};

const skip: Record<number, Line> = {
  1: { مذكر: "تخطَّ الهمس", مؤنث: "تخطّي الهمس" },
  2: { مذكر: "تخطَّ اللمس", مؤنث: "تخطّي اللمس" },
  3: { مذكر: "تخطَّ اللسان", مؤنث: "تخطّي اللسان" },
  4: { مذكر: "تخطَّ الذروة", مؤنث: "تخطّي الذروة" },
};

const myTurn: Record<number, Line> = {
  1: { مذكر: "همسك يشتاق", مؤنث: "همسكِ يشتاق" },
  2: { مذكر: "يدك أقرب", مؤنث: "يدكِ أقرب" },
  3: { مذكر: "فمك له موعد", مؤنث: "فمكِ له موعد" },
  4: { مذكر: "جسدك يطلب", مؤنث: "جسدكِ يطلب" },
};

const theirTurn: Record<number, Line> = {
  1: { مذكر: "يهمس أولاً", مؤنث: "تهمس أولاً" },
  2: { مذكر: "يلمس أولاً", مؤنث: "تلمس أولاً" },
  3: { مذكر: "فمه أقرب", مؤنث: "فمها أقرب" },
  4: { مذكر: "جسده يطلب", مؤنث: "جسدها يطلب" },
};

const cover: Record<number, Line> = {
  1: { مذكر: "لا تستعجل الكشف", مؤنث: "لا تستعجلين الكشف" },
  2: { مذكر: "اللمس أقرب مما تظن", مؤنث: "اللمس أقرب مما تظنين" },
  3: { مذكر: "الفم قبل الكلام", مؤنث: "الفم قبل الكلام… تمهّلي" },
  4: { مذكر: "الذروة تنتظر إذنك", مؤنث: "الذروة تنتظر إذنكِ" },
};

const teasers: Record<number, Line[]> = {
  1: [
    { مذكر: "خلّ الشهوة تتكلم قبل ما تقرأ.", مؤنث: "خلّي الشهوة تتكلم قبل ما تقرأين." },
    { مذكر: "همسة على وشك تلمس أذنك.", مؤنث: "همسة على وشك تلمس أذنكِ." },
    { مذكر: "عينك عليها… الكلام جاي أجرأ.", مؤنث: "عينكِ عليه… الكلام جاي أجرأ." },
    { مذكر: "لا تفتحها بسرعة. دفء أول، ثم الجملة.", مؤنث: "لا تفتحينها بسرعة. دفء أول، ثم الجملة." },
  ],
  2: [
    { مذكر: "يداك جاهزة؟ البطاقة أقرب من قبلة.", مؤنث: "يداكِ جاهزة؟ البطاقة أقرب من قبلة." },
    { مذكر: "اللمس الجاي أبطأ مما تتوقع.", مؤنث: "اللمس الجاي أبطأ مما تتوقعين." },
    { مذكر: "جلدها تحت الجملة… اقرأ ثم اقترب.", مؤنث: "جلده تحت الجملة… اقرئي ثم اقتربي." },
    { مذكر: "نفس واحد، وبعده يدك تتحرك.", مؤنث: "نفس واحد، وبعده يدكِ تتحرك." },
  ],
  3: [
    { مذكر: "لسانك له موعد بعد هالسطر.", مؤنث: "لسانكِ له موعد بعد هالسطر." },
    { مذكر: "الفم أقرب من الكلام الحين.", مؤنث: "الفم أقرب من الكلام الحين… استعدي." },
    { مذكر: "لا تبلع الجملة. ذقها ببطء.", مؤنث: "لا تبلعين الجملة. ذوقيها ببطء." },
    { مذكر: "يد وفم… البطاقة تختار الترتيب.", مؤنث: "يد وفم… البطاقة تختار الترتيب لكِ." },
  ],
  4: [
    { مذكر: "جسدك يطلب الدخول… اقرأ البطاقة أولاً.", مؤنث: "جسدكِ يطلب الدخول… اقرئي البطاقة أولاً." },
    { مذكر: "الذروة قريبة. اقرأ العمق قبل الحركة.", مؤنث: "الذروة قريبة. اقرئي العمق قبل الحركة." },
    { مذكر: "نفسها على وشك يختلط بنفسك.", مؤنث: "نفسه على وشك يختلط بنفسكِ." },
    { مذكر: "لا تتعجل القذف. الجملة تفتح الباب.", مؤنث: "لا تتعجلين. الجملة تفتح لكِ الباب." },
  ],
};

const afterCard: Record<number, Line> = {
  1: { مذكر: "بطاقتك وحدك. قُلها ببطء، أو تخطَّ إذا ما وافقت.", مؤنث: "بطاقتكِ وحدك. قوليها ببطء، أو تخطّي إذا ما وافقتِ." },
  2: { مذكر: "المس بهدوء. التخطي مفتوح إذا الإشارة مو نعم.", مؤنث: "المسي بهدوء. التخطي مفتوح إذا الإشارة مو نعم." },
  3: { مذكر: "فمك ويديك على إيقاعها. توقّف متى قالت.", مؤنث: "فمكِ ويدكِ على إيقاعه. توقّفي متى قال." },
  4: { مذكر: "ادخل بالإيقاع اللي تطلبه. التخطي بلا عقوبة.", مؤنث: "استقبليه بالإيقاع اللي يريحكِ. التخطي بلا عقوبة." },
};

function stageLine(table: Record<number, Line>, stage: number, gender: Gender) {
  return (table[stage] ?? table[1])[gender];
}

export function spinLabel(stage: number, gender: Gender, busy: boolean) {
  if (busy) return gender === "مؤنث" ? "النار تختار لكِ…" : "النار تختار لك…";
  return stageLine(spin, stage, gender);
}

export function doneLabel(stage: number, gender: Gender) {
  return stageLine(done, stage, gender);
}

export function skipLabel(stage: number, gender: Gender) {
  return stageLine(skip, stage, gender);
}

export function turnTitle(stage: number, gender: Gender, isTurn: boolean, partnerName: string, partnerGender: Gender | null) {
  if (isTurn) return stageLine(myTurn, stage, gender);
  const who = partnerGender ? stageLine(theirTurn, stage, partnerGender) : "يكمل أولاً";
  return `${partnerName} ${who}`;
}

export function coverTitle(stage: number, gender: Gender, isTurn: boolean) {
  if (!isTurn) return gender === "مؤنث" ? "مفاجأتكِ تتأخر عمدًا" : "مفاجأتك تتأخر عمدًا";
  return stageLine(cover, stage, gender);
}

export function revealButton(gender: Gender) {
  return gender === "مؤنث" ? "اكشفيها الآن" : "اكشفها الآن";
}

export function cardTeaser(stage: number, gender: Gender, seed: number) {
  const list = teasers[stage] ?? teasers[1];
  const index = ((seed % list.length) + list.length) % list.length;
  return list[index][gender];
}

export function cardAfter(stage: number, gender: Gender) {
  return stageLine(afterCard, stage, gender);
}

export function heatCopy(heat: number, stage: number, gender: Gender) {
  const woman = gender === "مؤنث";
  if (heat >= 100) return woman ? "ذروتكِ كاملة" : "ذروتك كاملة";
  if (heat >= 75) {
    if (stage >= 4) return woman ? "جسدكِ يطلب الدخول" : "جسدك يطلب الدخول";
    if (stage >= 3) return woman ? "فمكِ يشتاق" : "فمك يشتاق";
    return woman ? "حرارتكِ تذوب" : "حرارتك تذوب";
  }
  if (heat >= 50) {
    if (stage >= 3) return woman ? "الشهوة باينة عليكِ" : "الشهوة باينة عليك";
    return woman ? "دفئكِ يطلع" : "دفئك يطلع";
  }
  if (heat >= 25) return woman ? "الشرارة على جلدكِ" : "الشرارة على جلدك";
  return woman ? "الليل لسه يفتح لكِ" : "الليل لسه يفتح لك";
}

export function heatBand(heat: number) {
  if (heat >= 100) return "peak";
  if (heat >= 75) return "high";
  if (heat >= 50) return "mid";
  if (heat >= 25) return "warm";
  return "low";
}

export function streakCopy(streak: number, gender: Gender) {
  if (streak > 0) return gender === "مؤنث" ? `سلسلة على جلدكِ ×${streak}` : `سلسلة على جلدك ×${streak}`;
  return gender === "مؤنث" ? "أتممي بطاقة وتشتعلين" : "أتمم بطاقة وتشتعل";
}

export function secretFoot(secretActive: boolean, secretIn: number, gender: Gender) {
  const woman = gender === "مؤنث";
  if (secretActive) return woman ? "القرص يسكت… همستكِ أقرب" : "القرص يسكت… همستك أقرب";
  if (secretIn === 1) return woman ? "بطاقة ثم تهمسين" : "بطاقة ثم تهمس";
  return woman ? "بطاقتان ثم همستكِ" : "بطاقتان ثم همستك";
}

export function timerCopy(stage: number, gender: Gender, seconds: number, expired: boolean) {
  const woman = gender === "مؤنث";
  if (expired) return woman ? "وقتكِ ذاب" : "وقتك ذاب";
  if (seconds <= 3) {
    if (stage >= 4) return woman ? "ادخليه الآن" : "ادخلها الآن";
    if (stage >= 3) return woman ? "فمكِ يضيق" : "فمك يضيق";
    return woman ? "أنفاسكِ تسرع" : "أنفاسك تسرع";
  }
  if (seconds <= 10) {
    if (stage >= 4) return woman ? "الذروة تضيق" : "الذروة تضيق";
    if (stage >= 2) return woman ? "اللمس يقرّب" : "اللمس يقرّب";
    return woman ? "الهمس يقرّب" : "الهمس يقرّب";
  }
  if (stage >= 4) return woman ? "وقت الدخول" : "وقت الدخول";
  if (stage >= 3) return woman ? "وقت الفم" : "وقت الفم";
  if (stage >= 2) return woman ? "وقت اللمس" : "وقت اللمس";
  return woman ? "وقت الهمس" : "وقت الهمس";
}

export function expiredNote(gender: Gender) {
  return gender === "مؤنث"
    ? "كمّلي براحتكِ أو تخطّي؛ انتهاء الوقت بلا عقوبة."
    : "كمّل براحتك أو تخطَّ؛ انتهاء الوقت بلا عقوبة.";
}

export function emptyStage(gender: Gender) {
  return gender === "مؤنث"
    ? "المرحلة اشتعلت. افتحي التالية وأنتما لسه دافيين."
    : "المرحلة اشتعلت. افتح التالية وأنتما لسه دافيين.";
}

export function nextStageLabel(stage: number, gender: Gender) {
  if (stage >= 4) return gender === "مؤنث" ? "ارجعي للهمس" : "ارجع للهمس";
  return gender === "مؤنث" ? "ادخلي المرحلة الجاية" : "ادخل المرحلة الجاية";
}

export function waitHint(gender: Gender) {
  return gender === "مؤنث"
    ? "خلّيه يكمّل. أزراركِ تظهر لما يصير الدور عليكِ."
    : "خلّها تكمّل. أزرارك تظهر لما يصير الدور عليك.";
}

export function inviteLede(gender: Gender) {
  return gender === "مؤنث"
    ? "هو على بعد دعوة. أرسلي الرابط وخلّي الليل يسخن."
    : "هي على بعد دعوة. أرسل الرابط وخلّ الليل يسخن.";
}

export function inviteWait(gender: Gender) {
  return gender === "مؤنث" ? "بانتظاره… الغرفة دافئة" : "بانتظارها… الغرفة دافئة";
}

export function entrySubmit(gender: Gender, joining: boolean, pending: boolean) {
  if (pending) return gender === "مؤنث" ? "أجهّز لكِ الليل…" : "أجهّز لك الليل…";
  if (joining) return gender === "مؤنث" ? "ادخلي إليه" : "ادخل إليها";
  return gender === "مؤنث" ? "أنشئي الغرفة وادعُه" : "أنشئ الغرفة وادعُها";
}

export function secretPlaceholder(gender: Gender) {
  return gender === "مؤنث"
    ? "اكتبي اللي يولّعكِ… ما ينكشف إلا مع جوابه"
    : "اكتب اللي يولّعك… ما ينكشف إلا مع جوابها";
}

export function secretSeal(gender: Gender, pending: boolean) {
  if (pending) return "أحفظ همستك…";
  return gender === "مؤنث" ? "اختمي همستكِ" : "اختم همستك";
}

export function secretHold(gender: Gender, partnerName: string, partnerReady: boolean) {
  if (partnerReady) return "الهمستان على النار";
  return gender === "مؤنث" ? `همستكِ محفوظة… بانتظار ${partnerName}` : `همستك محفوظة… بانتظار ${partnerName}`;
}

export function secretFinish(gender: Gender, pending: boolean) {
  if (pending) return "نرجع للنار…";
  return gender === "مؤنث" ? "ارجعي للقرص" : "ارجع للقرص";
}

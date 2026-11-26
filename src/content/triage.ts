import type { Direction } from "./doctors";

export interface TriageOption {
  id: string;
  label: string;
  /** Что обычно делают на первом приёме */
  firstVisit: string;
  direction: string;
  doctorIds: string[];
}

export interface TriageConcern {
  id: string;
  label: string;
  icon: "tooth-missing" | "pain" | "braces" | "kid" | "smile" | "calm" | "clean";
  question: string;
  options: TriageOption[];
  directionTag: Direction;
}

/**
 * Никаких диагнозов: «обычно начинают с…», «врач подскажет на консультации».
 */
export const triage: TriageConcern[] = [
  {
    id: "missing",
    label: "Нет зуба",
    icon: "tooth-missing",
    question: "Сколько зубов нет?",
    directionTag: "implant",
    options: [
      { id: "one", label: "Один", direction: "Имплантация", doctorIds: ["tuikin", "zakirov", "husainov"], firstVisit: "Обычно начинают с консультации и КТ — снимок делают в день обращения. Врач показывает его на экране и объясняет варианты." },
      { id: "few", label: "Несколько", direction: "Имплантация", doctorIds: ["azyukov", "shagivaleev", "zemdikhanov"], firstVisit: "Обычно начинают с КТ и осмотра. Врач покажет, какие варианты возможны, и составит план с этапами." },
      { id: "all", label: "Все или почти все", direction: "Имплантация, All-on-4", doctorIds: ["husnatdinov", "husainov", "azyukov"], firstVisit: "Обычно начинают с КТ и подробной консультации. Врач объяснит, как устроен план восстановления челюсти и с чего можно начать." },
    ],
  },
  {
    id: "pain",
    label: "Болит зуб",
    icon: "pain",
    question: "Что ближе к Вашей ситуации?",
    directionTag: "therapy",
    options: [
      { id: "ache", label: "Ноет или реагирует на тёплое и холодное", direction: "Терапия", doctorIds: ["habirov", "ardyhanov", "ahmetova"], firstVisit: "Обычно начинают с осмотра и снимка. Врач объяснит, что происходит с зубом и можно ли его сохранить." },
      { id: "chip", label: "Скололся или потемнел", direction: "Терапия", doctorIds: ["sharifullin", "ahmetova", "konova"], firstVisit: "Обычно начинают с осмотра и фото зуба на экране. Врач подскажет, как лучше восстановить." },
      { id: "gum", label: "Беспокоят дёсны", direction: "Пародонтология", doctorIds: ["konova", "aleksandrova"], firstVisit: "Обычно начинают с осмотра дёсен. Врач подскажет, что делать в Вашем случае." },
    ],
  },
  {
    id: "bite",
    label: "Кривые зубы / прикус",
    icon: "braces",
    question: "Что Вас интересует?",
    directionTag: "ortho",
    options: [
      { id: "adult", label: "Брекеты или элайнеры для взрослого", direction: "Ортодонтия", doctorIds: ["husnatdinova", "samsonova", "askerova"], firstVisit: "Обычно начинают с консультации ортодонта и диагностики. Врач расскажет, чем отличаются брекеты и элайнеры, и распечатает варианты лечения." },
      { id: "teen", label: "Для подростка", direction: "Ортодонтия", doctorIds: ["samsonova", "husainova", "bilalova"], firstVisit: "Обычно начинают со знакомства и диагностики. Врач объяснит план лечения Вам и подростку." },
      { id: "retainer", label: "Нужно наблюдение после брекетов", direction: "Ортодонтия", doctorIds: ["husnatdinova", "bilalova"], firstVisit: "Обычно начинают с контрольного осмотра. Врач подскажет, как закрепить результат." },
    ],
  },
  {
    id: "kid",
    label: "Ребёнку",
    icon: "kid",
    question: "Сколько лет ребёнку?",
    directionTag: "kids",
    options: [
      { id: "small", label: "До 6 лет", direction: "Детская стоматология", doctorIds: ["ahunzyanova", "gilmutdinova"], firstVisit: "Обычно начинают со знакомства с врачом и кабинетом. Без спешки — врач сам решит, как лучше подойти к ребёнку." },
      { id: "mid", label: "От 6 до 12 лет", direction: "Детская стоматология", doctorIds: ["gilmutdinova", "ahunzyanova"], firstVisit: "Обычно начинают с осмотра и разговора с ребёнком. Врач объяснит план родителям." },
      { id: "teen", label: "Подросток", direction: "Терапия или ортодонтия", doctorIds: ["samsonova", "habirov", "husnatdinova"], firstVisit: "Обычно начинают с осмотра. Врач подскажет, нужен ли ортодонт." },
    ],
  },
  {
    id: "smile",
    label: "Хочу красивую улыбку",
    icon: "smile",
    question: "Что хочется изменить?",
    directionTag: "therapy",
    options: [
      { id: "shade", label: "Цвет зубов", direction: "Гигиена и отбеливание", doctorIds: ["aleksandrova", "shageeva"], firstVisit: "Обычно начинают с профессиональной гигиены и осмотра. Врач подскажет, подходит ли отбеливание." },
      { id: "shape", label: "Форма и ровность", direction: "Эстетика", doctorIds: ["sharifullin", "ahmetova"], firstVisit: "Обычно начинают с консультации и фото. Врач покажет варианты — от пломб до виниров." },
      { id: "line", label: "Выровнять зубы", direction: "Ортодонтия", doctorIds: ["husnatdinova", "samsonova"], firstVisit: "Обычно начинают с консультации ортодонта и диагностики." },
    ],
  },
  {
    id: "fear",
    label: "Боюсь лечиться",
    icon: "calm",
    question: "Что Вас больше всего пугает?",
    directionTag: "sedation",
    options: [
      { id: "pain", label: "Боль", direction: "Лечение без боли", doctorIds: ["muhametyanov", "habirov", "shagivaleev"], firstVisit: "Обычно начинают с разговора. Врач расскажет про анестезию и седацию и ответит на вопросы — без спешки." },
      { id: "long", label: "Длинное лечение", direction: "Лечение под седацией", doctorIds: ["muhametyanov", "zakirov"], firstVisit: "Обычно начинают с консультации. Врач и анестезиолог подскажут, подходит ли Вам седация." },
      { id: "all", label: "Всё сразу", direction: "Лечение без боли", doctorIds: ["askerova", "shagivaleev", "muhametyanov"], firstVisit: "Обычно начинают с беседы. Можно прийти просто познакомиться — лечить в этот день никто не будет." },
    ],
  },
  {
    id: "clean",
    label: "Чистка",
    icon: "clean",
    question: "Что нужно?",
    directionTag: "hygiene",
    options: [
      { id: "hyg", label: "Профессиональная гигиена", direction: "Гигиена", doctorIds: ["aleksandrova", "shageeva", "konova"], firstVisit: "Обычно приём — это осмотр, чистка и советы по уходу в домашних условиях." },
      { id: "white", label: "Чистка и отбеливание", direction: "Гигиена и отбеливание", doctorIds: ["aleksandrova", "shageeva"], firstVisit: "Обычно начинают с осмотра и гигиены. Врач подскажет про отбеливание." },
    ],
  },
];

export type Direction =
  | "implant"
  | "ortho"
  | "therapy"
  | "perio"
  | "kids"
  | "hygiene"
  | "surgery"
  | "sedation";

export interface Doctor {
  id: string;
  surname: string;
  name: string;
  patronymic: string;
  roles: string[];
  directions: Direction[];
  chief?: boolean;
  /** Оттенок монограммы (0–360) */
  hue: number;
  experience: string;
  photo: string;
}

const EXP = "[стаж — уточнить]";
const PHOTO = "[фото — от клиента]";

export const doctors: Doctor[] = [
  { id: "tuikin", surname: "Туйкин", name: "Никита", patronymic: "Валерьевич", roles: ["Главный врач", "Хирург-имплантолог"], directions: ["implant", "surgery"], chief: true, hue: 168, experience: EXP, photo: PHOTO },
  { id: "zakirov", surname: "Закиров", name: "Динар", patronymic: "Рафаэлевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 176, experience: EXP, photo: PHOTO },
  { id: "azyukov", surname: "Азюков", name: "Рамиль", patronymic: "Равильевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 160, experience: EXP, photo: PHOTO },
  { id: "shagivaleev", surname: "Шагивалеев", name: "Булат", patronymic: "Талгатович", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 184, experience: EXP, photo: PHOTO },
  { id: "husnatdinov", surname: "Хуснатдинов", name: "Анвар", patronymic: "Тагирович", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 150, experience: EXP, photo: PHOTO },
  { id: "husainov", surname: "Хусаинов", name: "Айнур", patronymic: "Ильшатович", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 172, experience: EXP, photo: PHOTO },
  { id: "zemdikhanov", surname: "Земдиханов", name: "Динар", patronymic: "Равилевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 164, experience: EXP, photo: PHOTO },

  { id: "konova", surname: "Конова", name: "Алина", patronymic: "Алексеевна", roles: ["Терапевт", "Пародонтолог"], directions: ["therapy", "perio", "hygiene"], hue: 28, experience: EXP, photo: PHOTO },
  { id: "sharifullin", surname: "Шарифуллин", name: "Айзат", patronymic: "Айратович", roles: ["Терапевт"], directions: ["therapy"], hue: 34, experience: EXP, photo: PHOTO },
  { id: "habirov", surname: "Хабиров", name: "Раиль", patronymic: "Шамилович", roles: ["Терапевт"], directions: ["therapy"], hue: 22, experience: EXP, photo: PHOTO },
  { id: "aleksandrova", surname: "Александрова", name: "Мария", patronymic: "Дмитриевна", roles: ["Терапевт", "Пародонтолог"], directions: ["therapy", "perio", "hygiene"], hue: 40, experience: EXP, photo: PHOTO },
  { id: "ardyhanov", surname: "Ардыханов", name: "Абузар", patronymic: "Фиргатович", roles: ["Терапевт"], directions: ["therapy"], hue: 18, experience: EXP, photo: PHOTO },
  { id: "ahmetova", surname: "Ахметова", name: "Алсу", patronymic: "Хабибулловна", roles: ["Терапевт"], directions: ["therapy"], hue: 46, experience: EXP, photo: PHOTO },
  { id: "shageeva", surname: "Шагеева", name: "Азалия", patronymic: "Мунировна", roles: ["Терапевт", "Гигиена"], directions: ["therapy", "hygiene"], hue: 30, experience: EXP, photo: PHOTO },

  { id: "husnatdinova", surname: "Хуснатдинова", name: "Дарья", patronymic: "Александровна", roles: ["Ортодонт"], directions: ["ortho"], hue: 200, experience: EXP, photo: PHOTO },
  { id: "samsonova", surname: "Самсонова", name: "Арина", patronymic: "Викторовна", roles: ["Ортодонт"], directions: ["ortho"], hue: 208, experience: EXP, photo: PHOTO },
  { id: "askerova", surname: "Аскерова", name: "Алия", patronymic: "Суюновна", roles: ["Ортодонт"], directions: ["ortho"], hue: 192, experience: EXP, photo: PHOTO },
  { id: "husainova", surname: "Хусаинова", name: "Мария", patronymic: "Геннадьевна", roles: ["Ортодонт"], directions: ["ortho"], hue: 216, experience: EXP, photo: PHOTO },
  { id: "bilalova", surname: "Билалова", name: "Алсу", patronymic: "Альбертовна", roles: ["Ортодонт"], directions: ["ortho"], hue: 196, experience: EXP, photo: PHOTO },

  { id: "ahunzyanova", surname: "Ахунзянова", name: "Айсылу", patronymic: "Юнусовна", roles: ["Детский стоматолог"], directions: ["kids"], hue: 14, experience: EXP, photo: PHOTO },
  { id: "gilmutdinova", surname: "Гильмутдинова", name: "Альбина", patronymic: "Зефаровна", roles: ["Детский стоматолог"], directions: ["kids"], hue: 8, experience: EXP, photo: PHOTO },

  { id: "muhametyanov", surname: "Мухаметьянов", name: "Марсель", patronymic: "Венерович", roles: ["Врач-анестезиолог"], directions: ["sedation"], hue: 140, experience: EXP, photo: PHOTO },
];

export const directionLabels: Record<Direction, string> = {
  implant: "Имплантация",
  ortho: "Ортодонтия",
  therapy: "Терапия",
  perio: "Дёсны",
  kids: "Детям",
  hygiene: "Гигиена",
  surgery: "Хирургия",
  sedation: "Седация",
};

export const doctorFilters: { id: Direction | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "implant", label: "Имплантация" },
  { id: "therapy", label: "Терапия" },
  { id: "ortho", label: "Ортодонты" },
  { id: "kids", label: "Детские" },
  { id: "perio", label: "Пародонтология" },
];

export const fullName = (d: Doctor) => `${d.surname} ${d.name} ${d.patronymic}`;
export const initials = (d: Doctor) => `${d.surname[0]}${d.name[0]}`;
export const byId = (id: string) => doctors.find((d) => d.id === id);
export const byDirection = (dir: Direction) => doctors.filter((d) => d.directions.includes(dir));

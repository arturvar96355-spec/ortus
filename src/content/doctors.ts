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

const PHOTO = "демо-портрет";

export const doctors: Doctor[] = [
  { id: "sokolov", surname: "Соколов", name: "Андрей", patronymic: "Викторович", roles: ["Главный врач", "Хирург-имплантолог"], directions: ["implant", "surgery"], chief: true, hue: 168, experience: "Стаж: 9 лет", photo: PHOTO },
  { id: "belov", surname: "Белов", name: "Денис", patronymic: "Олегович", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 176, experience: "Стаж: 11 лет", photo: PHOTO },
  { id: "kirillov", surname: "Кириллов", name: "Максим", patronymic: "Андреевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 160, experience: "Стаж: 6 лет", photo: PHOTO },
  { id: "gromov", surname: "Громов", name: "Артём", patronymic: "Сергеевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 184, experience: "Стаж: 15 лет", photo: PHOTO },
  { id: "lebedev", surname: "Лебедев", name: "Игорь", patronymic: "Павлович", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 150, experience: "Стаж: 17 лет", photo: PHOTO },
  { id: "orlov", surname: "Орлов", name: "Станислав", patronymic: "Юрьевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 172, experience: "Стаж: 8 лет", photo: PHOTO },
  { id: "zaytsev", surname: "Зайцев", name: "Павел", patronymic: "Николаевич", roles: ["Хирург-имплантолог", "Ортопед"], directions: ["implant", "surgery"], hue: 164, experience: "Стаж: 6 лет", photo: PHOTO },

  { id: "morozova", surname: "Морозова", name: "Елена", patronymic: "Алексеевна", roles: ["Терапевт", "Пародонтолог"], directions: ["therapy", "perio", "hygiene"], hue: 28, experience: "Стаж: 6 лет", photo: PHOTO },
  { id: "volkov", surname: "Волков", name: "Никита", patronymic: "Евгеньевич", roles: ["Терапевт"], directions: ["therapy"], hue: 34, experience: "Стаж: 4 года", photo: PHOTO },
  { id: "smirnov", surname: "Смирнов", name: "Дмитрий", patronymic: "Романович", roles: ["Терапевт"], directions: ["therapy"], hue: 22, experience: "Стаж: 15 лет", photo: PHOTO },
  { id: "novikova", surname: "Новикова", name: "Ольга", patronymic: "Дмитриевна", roles: ["Терапевт", "Пародонтолог"], directions: ["therapy", "perio", "hygiene"], hue: 40, experience: "Стаж: 20 лет", photo: PHOTO },
  { id: "fedorov", surname: "Фёдоров", name: "Кирилл", patronymic: "Анатольевич", roles: ["Терапевт"], directions: ["therapy"], hue: 18, experience: "Стаж: 11 лет", photo: PHOTO },
  { id: "pavlova", surname: "Павлова", name: "Ирина", patronymic: "Сергеевна", roles: ["Терапевт"], directions: ["therapy"], hue: 46, experience: "Стаж: 4 года", photo: PHOTO },
  { id: "kuznetsova", surname: "Кузнецова", name: "Мария", patronymic: "Андреевна", roles: ["Терапевт", "Гигиена"], directions: ["therapy", "hygiene"], hue: 30, experience: "Стаж: 9 лет", photo: PHOTO },

  { id: "vasilieva", surname: "Васильева", name: "Анна", patronymic: "Игоревна", roles: ["Ортодонт"], directions: ["ortho"], hue: 200, experience: "Стаж: 20 лет", photo: PHOTO },
  { id: "titova", surname: "Титова", name: "Полина", patronymic: "Викторовна", roles: ["Ортодонт"], directions: ["ortho"], hue: 208, experience: "Стаж: 20 лет", photo: PHOTO },
  { id: "egorova", surname: "Егорова", name: "Алина", patronymic: "Максимовна", roles: ["Ортодонт"], directions: ["ortho"], hue: 192, experience: "Стаж: 14 лет", photo: PHOTO },
  { id: "popova", surname: "Попова", name: "Светлана", patronymic: "Олеговна", roles: ["Ортодонт"], directions: ["ortho"], hue: 216, experience: "Стаж: 11 лет", photo: PHOTO },
  { id: "zhukova", surname: "Жукова", name: "Дарья", patronymic: "Павловна", roles: ["Ортодонт"], directions: ["ortho"], hue: 196, experience: "Стаж: 8 лет", photo: PHOTO },

  { id: "ershova", surname: "Ершова", name: "Ксения", patronymic: "Андреевна", roles: ["Детский стоматолог"], directions: ["kids"], hue: 14, experience: "Стаж: 6 лет", photo: PHOTO },
  { id: "kiseleva", surname: "Киселёва", name: "Юлия", patronymic: "Борисовна", roles: ["Детский стоматолог"], directions: ["kids"], hue: 8, experience: "Стаж: 11 лет", photo: PHOTO },

  { id: "romanov", surname: "Романов", name: "Алексей", patronymic: "Игоревич", roles: ["Врач-анестезиолог"], directions: ["sedation"], hue: 140, experience: "Стаж: 9 лет", photo: PHOTO },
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

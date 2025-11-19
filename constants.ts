import { Vacancy } from "./types";

export const DEFAULT_VACANCY: Vacancy = {
    title: "",
    roleType: "",
    minExperience: 2,
    educationLevel: "Universitario",
    requiredSkills: "",
    desirableSkills: "",
    keywords: ""
};

export const MOCK_INSIGHTS = [
    "Se recomienda entrevistar a los 3 candidatos con score superior a 85 para asegurar calidad técnica.",
    "Revisar manualmente a los 2 candidatos 'Dudosos' que tienen buena experiencia pero faltan herramientas específicas.",
    "La habilidad 'Inglés Avanzado' es la brecha más común en el 40% de los descartados.",
    "Considerar flexibilizar los años de experiencia si se desea aumentar el pool de candidatos entrevistables.",
    "Priorizar contacto con Candidato A y B por su ajuste cultural potencial (keywords)."
];
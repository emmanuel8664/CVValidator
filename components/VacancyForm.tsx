import React from 'react';
import { Vacancy } from '../types';
import { Briefcase, GraduationCap, Award, Clock, FileText } from 'lucide-react';

interface VacancyFormProps {
  vacancy: Vacancy;
  setVacancy: (v: Vacancy) => void;
}

const VacancyForm: React.FC<VacancyFormProps> = ({ vacancy, setVacancy }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setVacancy({ ...vacancy, [name]: value });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Briefcase className="w-5 h-5 text-blue-600" />
        Datos de la Vacante
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título del Puesto</label>
          <input
            type="text"
            name="title"
            value={vacancy.title}
            onChange={handleChange}
            placeholder="Ej. Senior Sales Manager"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Área / Tipo de Rol</label>
                <input
                    type="text"
                    name="roleType"
                    value={vacancy.roleType}
                    onChange={handleChange}
                    placeholder="Ej. Ventas B2B"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gray-400"/> Experiencia Mínima (Años)
                </label>
                <input
                    type="number"
                    name="minExperience"
                    value={vacancy.minExperience}
                    onChange={handleChange}
                    min={0}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <GraduationCap className="w-4 h-4 text-gray-400"/> Nivel de Estudios Mínimo
            </label>
            <select
                name="educationLevel"
                value={vacancy.educationLevel}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
                <option value="Secundaria">Secundaria / Bachillerato</option>
                <option value="Técnico">Técnico / Formación Profesional</option>
                <option value="Universitario">Universitario / Grado</option>
                <option value="Posgrado">Posgrado / Máster / Doctorado</option>
            </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <Award className="w-4 h-4 text-gray-400"/> Skills Obligatorias (separadas por comas)
          </label>
          <textarea
            name="requiredSkills"
            value={vacancy.requiredSkills}
            onChange={handleChange}
            placeholder="Ej. Liderazgo, CRM Salesforce, Inglés avanzado, Negociación"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills Deseables</label>
          <input
            type="text"
            name="desirableSkills"
            value={vacancy.desirableSkills}
            onChange={handleChange}
            placeholder="Ej. Sector Automotriz, Marketing Digital"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <FileText className="w-4 h-4 text-gray-400"/> Palabras Clave Extra
            </label>
            <input
                type="text"
                name="keywords"
                value={vacancy.keywords}
                onChange={handleChange}
                placeholder="Ej. Proactivo, Trabajo en equipo, Disponibilidad para viajar"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
        </div>
      </div>
    </div>
  );
};

export default VacancyForm;
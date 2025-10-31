import { Link } from 'react-router-dom';
import type { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
}

export const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      <img src={experience.image} alt={experience.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{experience.title}</h3>
          <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            {experience.location}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-4 h-10">
          Curated small-group experience. Certified guide. Safety first with gear included.
        </p>
        <div className="flex justify-between items-center">
          <p className="text-gray-700">
            <span className="text-sm">From</span>
            <span className="text-xl font-bold ml-1">₹{experience.price}</span>
          </p>
          <Link
            to={`/experience/${experience._id}`}
            className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-md hover:bg-yellow-500 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ExperienceCard } from '../components/ExperienceCard';
import type { Experience } from '../types';

const API_URL = import.meta.env.VITE_API_BASE_URL;

const HomePage = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [filteredExperiences, setFilteredExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/experiences`);
        setExperiences(response.data);
        setFilteredExperiences(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch experiences. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      const filtered = experiences.filter(exp =>
        exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredExperiences(filtered);
    } else {
      setFilteredExperiences(experiences);
    }
  }, [searchParams, experiences]);

  if (loading) {
    return <div className="text-center py-10">Loading experiences...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {filteredExperiences.length > 0 ? (
        filteredExperiences.map((exp) => (
          <ExperienceCard key={exp._id} experience={exp} />
        ))
      ) : (
        <div className="col-span-full text-center py-10 text-gray-500">
          No experiences found matching your search.
        </div>
      )}
    </div>
  );
};

export default HomePage;
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCVStore } from '../stores/cvStore';
import CVBuilder from '../components/cv/CVBuilder';

const CVBuilderPage = () => {
  const { id } = useParams();
  const { createNewCV } = useCVStore();

  useEffect(() => {
    if (id === 'new') {
      // Create a new CV with default template
      createNewCV('Untitled CV', 'modern');
    }
  }, [id, createNewCV]);

  return <CVBuilder />;
};

export default CVBuilderPage;
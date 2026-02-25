const API_BASE = '/api';

export const submitSurvey = async (answers) => {
  try {
    const response = await fetch(`${API_BASE}/survey`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(answers),
    });
    return await response.json();
  } catch (error) {
    console.error('Error submitting survey:', error);
    return null;
  }
};

export const getResults = async () => {
  try {
    const response = await fetch(`${API_BASE}/results`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching results:', error);
    return [];
  }
};

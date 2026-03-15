import { DUMMY_EMPLOYEES } from '../utils/dummyData';

const API_URL = 'https://backend.jotish.in/backend_dev/gettabledata.php';

export const fetchEmployeeData = async () => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'test',
        password: '123456'
      }),
    });

    let apiData = [];
    if (response.ok) {
      const result = await response.json();
      apiData = Array.isArray(result) ? result : (result.data || []);
    }

    // Merge API data with rich dummy data for better visualization
    return [...apiData, ...DUMMY_EMPLOYEES];
  } catch (error) {
    console.error('Error fetching employee data, falling back to dummy data:', error);
    return DUMMY_EMPLOYEES;
  }
};

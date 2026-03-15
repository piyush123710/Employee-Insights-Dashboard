const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzales', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const designations = ['Software Engineer', 'Senior Developer', 'UI/UX Designer', 'Product Manager', 'Data Scientist', 'DevOps Engineer', 'Quality Analyst', 'Solutions Architect', 'Project Lead', 'HR Specialist'];
const cities = ['New York', 'London', 'San Francisco', 'Tokyo', 'Berlin', 'Paris', 'Mumbai', 'Sydney', 'Toronto', 'Dubai', 'Singapore', 'Amsterdam', 'Austin', 'Seattle', 'Bangalore', 'Tel Aviv', 'Stockholm'];

export const generateDummyData = (count = 1000) => {
  const data = [];
  for (let i = 1; i <= count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const designation = designations[Math.floor(Math.random() * designations.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const salary = Math.floor(Math.random() * (250000 - 50000) + 50000);

    data.push({
      id: 1000 + i,
      name: `${firstName} ${lastName}`,
      designation,
      city,
      salary
    });
  }
  return data;
};

export const DUMMY_EMPLOYEES = generateDummyData(1200);

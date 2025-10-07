export const generateCustomers = (count) => {
  const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emma', 'Chris', 'Lisa', 'Tom', 'Anna'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'business.net'];
  const addedByUsers = ['Karibey Misha', 'John Smith', 'Sarah Johnson', 'Mike Davis', 'Emma Wilson'];

  const customers = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${domains[Math.floor(Math.random() * domains.length)]}`;
    customers.push({
      id: `9790${String(i).padStart(8, '0')}`,
      name,
      phone: `+1${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
      email,
      score: Math.floor(Math.random() * 100),
      lastMessageAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      addedBy: addedByUsers[Math.floor(Math.random() * addedByUsers.length)],
      avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=ff6b35&color=fff`,
    });
  }

  return customers;
};

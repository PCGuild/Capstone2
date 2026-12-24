const makeUsername = (name, userId) => {
  const base = (name || 'user')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'user';

  return `${base}-${userId}`;
};

export default makeUsername
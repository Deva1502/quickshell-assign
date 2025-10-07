export const formatDate = (date) => {
  const options = {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  };
  return new Date(date).toLocaleString('en-US', options);
};

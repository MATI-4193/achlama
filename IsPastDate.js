export const isPastDate = (date) => {
    return new Date(date) < new Date(new Date().toDateString());
  };
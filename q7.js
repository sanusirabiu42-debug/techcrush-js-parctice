// Q7 - Format name to 'LASTNAME, Firstname' after trimming spaces
const formatName = (firstName, lastName) => {
  const first = firstName.trim();
  const last = lastName.trim();

  const formattedFirst = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  const formattedLast = last.toUpperCase();

  return `${formattedLast}, ${formattedFirst}`;
};

console.log(formatName(" esther ", " ogbu "));
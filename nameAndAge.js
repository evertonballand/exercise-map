/* eslint-disable arrow-body-style */
const { books } = require('./data/library');

const nameAndAge = () => {
  return books.map((element) => {
    const age = element.releaseYear - element.author.birthYear;
    return {
      author: element.author.name,
      age,
    };
  })
    .sort((a, b) => a.age - b.age);
};
console.log(nameAndAge());

module.exports = { nameAndAge };

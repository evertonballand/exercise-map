/* eslint-disable arrow-body-style */
const { books } = require('./data/library');

const formatedAuthorNamesBirth = () => {
  return books.map((element) => {
    return `${element.author.name} - ${element.author.birthYear}`;
  });
};

console.log(formatedAuthorNamesBirth());

module.exports = { formatedAuthorNamesBirth };

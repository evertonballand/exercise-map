const { books } = require('./data/library');

// eslint-disable-next-line arrow-body-style
const formatedBookNames = () => {
  // eslint-disable-next-line arrow-body-style
  return books.map((element) => {
    return `${element.name} - ${element.genre} - ${element.author.name}`;
  });
};

module.exports = { formatedBookNames };

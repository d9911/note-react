const { LoremIpsum } = require('lorem-ipsum');

const lorem = new LoremIpsum({
  sentencesPerParagraph: {
    max: 8,
    min: 4,
  },
  wordsPerSentence: {
    max: 16,
    min: 4,
  },
});

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    const u1 = new Array(15).fill('').map(() => ({
      title: lorem.generateWords(2 + Math.floor(Math.random() * 3)),
      body: lorem.generateSentences(1 + Math.floor(Math.random() * 3)),
      user_id: 1,
      updatedAt: new Date(),
      createdAt: new Date(),
    }));
    const u2 = new Array(15).fill('').map(() => ({
      title: lorem.generateWords(2 + Math.floor(Math.random() * 3)),
      body: lorem.generateSentences(1 + Math.floor(Math.random() * 3)),
      user_id: 2,
      updatedAt: new Date(),
      createdAt: new Date(),
    }));
    const u3 = new Array(15).fill('').map(() => ({
      title: lorem.generateWords(2 + Math.floor(Math.random() * 3)),
      body: lorem.generateSentences(1 + Math.floor(Math.random() * 3)),
      user_id: 3,
      updatedAt: new Date(),
      createdAt: new Date(),
    }));

    await queryInterface.bulkInsert('posts', [...u1, ...u2, ...u3], {});
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};

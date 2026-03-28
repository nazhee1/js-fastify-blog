'use strict';

module.exports = {
  async up(queryInterface) {
    return queryInterface.bulkInsert('articles', [
      {
        title: 'Test1',
        content: 'TestTestTest',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('articles', null, {});
  },
};

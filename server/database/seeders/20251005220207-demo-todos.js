'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    await queryInterface.bulkInsert('todos', [
      {
        id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
        title: 'Review project documentation',
        description: '<p>Go through the <strong>API specs</strong> and <em>architecture docs</em></p><ul><li>Review authentication flow</li><li>Check database schema</li></ul>',
        datetime: new Date(today.getTime() + 9 * 60 * 60 * 1000).toISOString(),
        date: today.toISOString().split('T')[0],
        priority: 'high',
        status: 'in-progress',
        created_at: now,
        updated_at: now
      },
      {
        id: 'b1ffcd88-8c1b-4ef8-bb6d-6bb9bd380a22',
        title: 'Team standup meeting',
        description: '<p>Daily sync with the development team</p><p>Discuss:</p><ul><li>Yesterday\'s progress</li><li>Today\'s tasks</li><li>Blockers</li></ul>',
        datetime: new Date(today.getTime() + 10 * 60 * 60 * 1000).toISOString(),
        date: today.toISOString().split('T')[0],
        priority: 'medium',
        status: 'pending',
        created_at: now,
        updated_at: now
      },
      {
        id: 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
        title: 'Code review',
        description: '<p>Review <strong>pull requests</strong> from team members</p><blockquote>Focus on code quality and testing</blockquote>',
        datetime: new Date(today.getTime() + 14 * 60 * 60 * 1000).toISOString(),
        date: today.toISOString().split('T')[0],
        priority: 'high',
        status: 'pending',
        created_at: now,
        updated_at: now
      },
      {
        id: 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
        title: 'Update dependencies',
        description: '<p>Check for package updates and security patches</p><ol><li>Run npm audit</li><li>Update packages</li><li>Run tests</li></ol>',
        datetime: new Date(today.getTime() + 24 * 60 * 60 * 1000 + 11 * 60 * 60 * 1000).toISOString(),
        date: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'low',
        status: 'pending',
        created_at: now,
        updated_at: now
      },
      {
        id: 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
        title: 'Client presentation',
        description: '<h2>Q4 Roadmap Presentation</h2><p>Present the upcoming features and timeline to the client</p>',
        datetime: new Date(today.getTime() + 48 * 60 * 60 * 1000 + 15 * 60 * 60 * 1000).toISOString(),
        date: new Date(today.getTime() + 48 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'high',
        status: 'pending',
        created_at: now,
        updated_at: now
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('todos', null, {});
  }
};

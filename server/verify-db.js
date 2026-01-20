
import db from './models/index.js';

const verify = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    // Sync models to ensure tables exist for this test (in prod use migrations)
    await db.sequelize.sync();
    console.log('Database synced.');

    // Create a User
    const user = await db.User.create({
      name: 'Test Verify User',
      email: 'verify_' + Date.now() + '@example.com',
      password: 'password123'
    });
    console.log('User created:', user.toJSON());

    // Create a Project
    const project = await db.Project.create({
      name: 'Test Verify Project',
      description: 'A test project',
      techstack: ['Node', 'Postgres'],
      client: 'Self',
      role: 'Dev',
      duration: '1 hour'
    });
    console.log('Project created:', project.toJSON());

    // Check Activity Log (assuming middleware logs requests, but here we can check direct creation)
    const log = await db.ActivityLog.create({
        userId: user.id,
        action: 'VERIFY_SCRIPT',
        description: 'Verification script run',
        ip: '127.0.0.1'
    });
    console.log('Activity Log created:', log.toJSON());

    console.log('Verification Successful!');
    process.exit(0);
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

verify();

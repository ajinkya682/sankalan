import { connectDb } from '../config/db.js';
import { env } from '../config/env.js';
import { Center } from '../models/Center.js';
import { Group } from '../models/Group.js';
import { User } from '../models/User.js';

async function seed() {
  await connectDb();

  const group = await Group.findOneAndUpdate(
    { name: 'Sample Group' },
    {
      name: 'Sample Group',
      village: 'Sample Village',
      block: 'Sample Block',
      description: 'Default group for testing'
    },
    { upsert: true, new: true }
  );

  const center = await Center.findOneAndUpdate(
    { name: 'Anganwadi Center 1' },
    {
      name: 'Anganwadi Center 1',
      village: 'Sample Village',
      block: 'Sample Block',
      groupId: group._id
    },
    { upsert: true, new: true }
  );

  const adminPasswordHash = await User.hashPassword(env.defaultAdminPassword);

  await User.findOneAndUpdate(
    { mobile: '9999999999' },
    {
      name: 'System Admin',
      mobile: '9999999999',
      role: 'admin',
      passwordHash: adminPasswordHash
    },
    { upsert: true, new: true }
  );

  await User.findOneAndUpdate(
    { mobile: '8888888888' },
    {
      name: 'Worker One',
      mobile: '8888888888',
      role: 'worker',
      centerId: center._id,
      assignedCenterIds: [center._id]
    },
    { upsert: true, new: true }
  );

  console.log('Sample data seeded');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

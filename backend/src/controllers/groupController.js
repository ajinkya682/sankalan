import { Group } from '../models/Group.js';
import { groupSchema, validate } from '../utils/validators.js';

export async function listGroups(_req, res) {
  const groups = await Group.find().sort({ block: 1, village: 1, name: 1 });
  return res.json({ groups });
}

export async function createGroup(req, res) {
  const payload = validate(groupSchema, req.body);
  const group = await Group.create(payload);
  return res.status(201).json({ group });
}

export async function updateGroup(req, res) {
  const payload = validate(groupSchema, req.body);
  const group = await Group.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true
  });

  if (!group) {
    return res.status(404).json({ message: 'Group not found' });
  }

  return res.json({ group });
}

export async function deleteGroup(req, res) {
  const group = await Group.findByIdAndDelete(req.params.id);
  if (!group) {
    return res.status(404).json({ message: 'Group not found' });
  }
  return res.json({ message: 'Group deleted successfully' });
}

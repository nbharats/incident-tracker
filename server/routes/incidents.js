const router = require('express').Router();
const Incident = require('../models/Incident');

router.use(require('../middleware/auth'));

const NEXT_STATUS = {
  Open: ['Investigating'],
  Investigating: ['Resolved'],
  Resolved: ['Investigating'],
};

async function findOwn(req, res) {
  const incident = await Incident.findOne({ _id: req.params.id, owner: req.userId });
  if (!incident) res.status(404).json({ error: 'Incident not found' });
  return incident;
}

router.get('/', async (req, res) => {
  res.json(await Incident.find({ owner: req.userId }).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  const { title, description, severity } = req.body || {};
  const incident = await Incident.create({ title, description, severity, owner: req.userId });
  res.status(201).json(incident);
});

router.get('/:id', async (req, res) => {
  const incident = await findOwn(req, res);
  if (incident) res.json(incident);
});

router.patch('/:id', async (req, res) => {
  const incident = await findOwn(req, res);
  if (!incident) return;
  const body = req.body || {};
  if (body.status && body.status !== incident.status) {
    if (!NEXT_STATUS[incident.status].includes(body.status)) {
      return res.status(400).json({ error: `Cannot move from ${incident.status} to ${body.status}` });
    }
    incident.status = body.status;
  }
  for (const field of ['title', 'description', 'severity']) {
    if (body[field] !== undefined) incident[field] = body[field];
  }
  res.json(await incident.save());
});

router.delete('/:id', async (req, res) => {
  const incident = await findOwn(req, res);
  if (!incident) return;
  await incident.deleteOne();
  res.status(204).end();
});

router.post('/:id/notes', async (req, res) => {
  const incident = await findOwn(req, res);
  if (!incident) return;
  incident.notes.push({ text: req.body?.text });
  res.status(201).json(await incident.save());
});

module.exports = router;

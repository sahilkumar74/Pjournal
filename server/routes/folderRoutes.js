// /server/routes/folderRoutes.js
const express = require('express');
const router = express.Router();
const Folder = require('../models/Folder');
const { v4: uuidv4 } = require('uuid');
const { noteSchema, stickySchema } = require('../middleware/validate');
const upload = require('multer')({ dest: 'uploads/' });
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Helper: Get today's date string
const getToday = () => new Date().toISOString().split('T')[0];

// GET: Today's Folder
router.get('/today', async (req, res) => {
  try {
    const today = getToday();
    let folder = await Folder.findOne({ date: today });
    if (!folder) {
      folder = new Folder({ date: today });
      await folder.save();
    }
    res.json(folder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Add Note
router.post('/note', async (req, res) => {
  try {
    const { title = 'New Note' } = req.body;
    const today = getToday();

    const newNote = {
      id: uuidv4(),
      title,
      logs: [{ change: 'Note created' }]
    };

    const folder = await Folder.findOneAndUpdate(
      { date: today },
      { $push: { notes: newNote } },
      { new: true, upsert: true }
    );

    const added = folder.notes[folder.notes.length - 1];
    res.json(added);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH: Update Note (Uses extended schema)
router.patch('/note/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = noteSchema.parse(req.body);
    const today = getToday();

    const folder = await Folder.findOne({ date: today });
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const note = folder.notes.id(id);
    if (!note) return res.status(404).json({ error: 'Note not found' });

    const logs = [];
    for (const [key, value] of Object.entries(updates)) {
      if (JSON.stringify(note[key]) !== JSON.stringify(value)) {
        logs.push({ change: `${key} updated` });
        note[key] = value;
      }
    }

    if (logs.length > 0) {
      note.logs.push(...logs.map(l => ({ ...l, timestamp: new Date() })));
    }
    note.updatedAt = new Date();

    await folder.save();
    res.json(note);
  } catch (err) {
    res.status(400).json({ error: err.errors?.[0]?.message || err.message });
  }
});

// DELETE: Delete Note
router.delete('/note/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const today = getToday();

    const folder = await Folder.findOneAndUpdate(
      { date: today },
      { $pull: { notes: { id } } },
      { new: true }
    );

    if (!folder) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Upload Image (Fixed route, added optimization & cleanup)
router.post('/uploads/image', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file' });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'yubnotes',
      resource_type: 'image',
      transformation: [
        { width: 1200, height: 1200, crop: 'limit' },
        { quality: 'auto', fetch_format: 'auto' }
      ]
    });

    fs.unlinkSync(req.file.path); // Cleanup temp file

    res.json({ url: result.secure_url });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path); // Cleanup on error
    res.status(500).json({ error: err.message });
  }
});

// POST: Upload Voice (New, with cleanup)
router.post('/uploads/voice', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file' });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'yubnotes/voice',
      resource_type: 'video',
      format: 'mp3'
    });

    fs.unlinkSync(req.file.path);

    res.json({ url: result.secure_url });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: err.message });
  }
});

// Journal Routes (New)
router.post('/journal', async (req, res) => {
  try {
    const { title = 'New Journal Entry' } = req.body;
    const today = getToday();

    const newJournal = {
      id: uuidv4(),
      title,
      content: '',
      logs: [{ change: 'Journal created' }],
      mood: null,
      weather: null,
      tags: []
    };

    const folder = await Folder.findOneAndUpdate(
      { date: today },
      { $push: { journals: newJournal } },
      { new: true, upsert: true }
    );

    const added = folder.journals[folder.journals.length - 1];
    res.json(added);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/journal/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = noteSchema.parse(req.body);
    const today = getToday();

    const folder = await Folder.findOne({ date: today });
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const journal = folder.journals.id(id);
    if (!journal) return res.status(404).json({ error: 'Journal not found' });

    const logs = [];
    for (const [key, value] of Object.entries(updates)) {
      if (JSON.stringify(journal[key]) !== JSON.stringify(value)) {
        logs.push({ change: `${key} updated` });
        journal[key] = value;
      }
    }

    if (logs.length > 0) {
      journal.logs.push(...logs.map(l => ({ ...l, timestamp: new Date() })));
    }
    journal.updatedAt = new Date();

    await folder.save();
    res.json(journal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/journal/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const today = getToday();

    await Folder.findOneAndUpdate(
      { date: today },
      { $pull: { journals: { id } } }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Search Notes/Journals (New, with filters)
router.get('/search', async (req, res) => {
  try {
    const { query, type = 'all', startDate, endDate } = req.query;
    
    const dateFilter = {};
    if (startDate) dateFilter.$gte = startDate;
    if (endDate) dateFilter.$lte = endDate;
    
    const folders = await Folder.find(
      Object.keys(dateFilter).length > 0 ? { date: dateFilter } : {}
    );

    let results = [];
    
    folders.forEach(folder => {
      if (type === 'all' || type === 'notes') {
        const matchingNotes = folder.notes.filter(note => 
          note.title.toLowerCase().includes(query.toLowerCase()) ||
          note.content.toLowerCase().includes(query.toLowerCase()) ||
          (note.tags && note.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())))
        ).map(note => ({ ...note.toObject(), type: 'note', date: folder.date }));
        results.push(...matchingNotes);
      }
      
      if (type === 'all' || type === 'journals') {
        const matchingJournals = folder.journals.filter(journal => 
          journal.title.toLowerCase().includes(query.toLowerCase()) ||
          journal.content.toLowerCase().includes(query.toLowerCase()) ||
          (journal.tags && journal.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())))
        ).map(j => ({ ...j.toObject(), type: 'journal', date: folder.date }));
        results.push(...matchingJournals);
      }
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Add Sticky (Original)
router.post('/sticky', async (req, res) => {
  try {
    const today = getToday();
    const newSticky = {
      id: uuidv4(),
      content: '',
      position: { x: Math.random() * 200, y: Math.random() * 200 },
      color: '#F4D03F'
    };

    const folder = await Folder.findOneAndUpdate(
      { date: today },
      { $push: { stickyNotes: newSticky } },
      { new: true, upsert: true }
    );

    const added = folder.stickyNotes[folder.stickyNotes.length - 1];
    res.json(added);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH: Update Sticky (Uses extended schema)
router.patch('/sticky/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = stickySchema.parse(req.body);
    const today = getToday();

    const folder = await Folder.findOne({ date: today });
    const sticky = folder.stickyNotes.id(id);
    if (!sticky) return res.status(404).json({ error: 'Sticky not found' });

    Object.assign(sticky, updates);
    await folder.save();

    res.json(sticky);
  } catch (err) {
    res.status(400).json({ error: err.errors?.[0]?.message || err.message });
  }
});

// DELETE: Delete Sticky (Original)
router.delete('/sticky/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const today = getToday();

    await Folder.findOneAndUpdate(
      { date: today },
      { $pull: { stickyNotes: { id } } }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
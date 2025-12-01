// /server/models/Folder.js
const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const LogSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  change: String
});

const NoteSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4, required: true },
  title: { type: String, default: 'Untitled Note' },
  content: { type: String, default: '' },
  images: [String],
  voiceNotes: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  logs: [LogSchema],
  // Enhanced from suggestions
  tags: [{ type: String }],
  category: { type: String, default: 'general' },
  color: { type: String, default: null },
  pinned: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  attachments: [{
    url: String,
    name: String,
    type: String,
    size: Number
  }],
  drawings: [{
    data: String, // Base64 or URL
    thumbnail: String
  }],
  links: [{
    url: String,
    title: String,
    description: String,
    image: String
  }],
  sharedWith: [String],
  permissions: {
    type: String,
    enum: ['private', 'view', 'edit'],
    default: 'private'
  },
  lastAccessedAt: { type: Date, default: Date.now }
});

NoteSchema.index({ title: 'text', content: 'text', tags: 'text' }); // Full-text search

const StickySchema = new mongoose.Schema({
  id: { type: String, default: uuidv4, required: true },
  content: { type: String, default: '' },
  position: { x: Number, y: Number },
  color: { type: String, default: '#F4D03F' },
  // Enhanced
  size: { width: Number, height: Number },
  zIndex: { type: Number, default: 0 }
});

const FolderSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true },
  notes: [NoteSchema],
  journals: [NoteSchema],
  stickyNotes: [StickySchema]
});

module.exports = mongoose.model('Folder', FolderSchema);
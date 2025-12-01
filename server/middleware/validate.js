// /server/middleware/validate.js
const { z } = require('zod');

const noteSchema = z.object({
  title: z.string().max(100).optional(),
  content: z.string().optional(),
  images: z.array(z.string().url()).optional(),
  voiceNotes: z.array(z.string().url()).optional(),
  tags: z.array(z.string()).optional(),
  category: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  pinned: z.boolean().optional(),
  archived: z.boolean().optional(),
  attachments: z.array(z.object({
    url: z.string().url(),
    name: z.string(),
    type: z.string(),
    size: z.number()
  })).optional(),
  drawings: z.array(z.object({
    data: z.string(),
    thumbnail: z.string().optional()
  })).optional(),
  links: z.array(z.object({
    url: z.string().url(),
    title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().url().optional()
  })).optional(),
  sharedWith: z.array(z.string()).optional(),
  permissions: z.enum(['private', 'view', 'edit']).optional()
});

const stickySchema = z.object({
  content: z.string().max(500).optional(),
  position: z.object({ x: z.number(), y: z.number() }).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  size: z.object({ width: z.number(), height: z.number() }).optional(), // New
  zIndex: z.number().optional() // New
});

module.exports = { noteSchema, stickySchema };
const { z } = require('zod');

const createServiceSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(80),
    description: z.string().trim().max(1000).optional(),
  }),
});

module.exports = { createServiceSchema };

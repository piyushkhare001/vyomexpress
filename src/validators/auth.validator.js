const { z } = require('zod');

const signupSchema = z.object({
  body: z.object({
    username: z.string().trim().min(3).max(50),
    email: z.string().trim().email().max(120),
    password: z.string().min(8).max(72),
  }),
});

const loginSchema = z.object({
  body: z.object({
    identifier: z.string().trim().min(3).max(120),
    password: z.string().min(8).max(72),
  }),
});

module.exports = { signupSchema, loginSchema };

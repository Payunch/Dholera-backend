/**
 * routes/user.js - Admin User Management Router
 */

const express = require('express');
const { z } = require('zod');
const router = express.Router();
const userService = require('../services/userService');
const { verifyToken } = require('./auth');

const userListSchema = z.object({
  Op: z.literal('UserList'),
  bint_ci: z.coerce.number().int().positive().optional().default(1),
  admin_cat: z.string().trim().max(64).optional().default(''),
});

const saveUserSchema = z.object({
  Op: z.literal('SaveUser'),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255).optional(),
  role: z.string().trim().max(40).optional(),
  admin_cat: z.string().trim().max(64).optional(),
  companyId: z.coerce.number().int().positive().optional(),
});

const deleteUserSchema = z.object({
  Op: z.literal('DeleteUser'),
  edit_userid: z.coerce.number().int().positive(),
});

const userOpSchema = z.discriminatedUnion('Op', [
  userListSchema,
  saveUserSchema,
  deleteUserSchema,
]);

router.post('/', verifyToken, async (req, res) => {
  try {
    const parsed = userOpSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ msgType: 'error', message: 'Invalid user operation or payload.' });
    }

    const data = parsed.data;
    if (data.Op === 'UserList') {
      const result = await userService.userList(data.bint_ci, data.admin_cat);
      return res.json(result);
    }
    if (data.Op === 'SaveUser') {
      const safePayload = {
        name: data.name,
        ...(data.email ? { email: data.email } : {}),
        ...(data.role ? { role: data.role } : {}),
        ...(data.admin_cat ? { admin_cat: data.admin_cat } : {}),
        ...(data.companyId ? { companyId: data.companyId } : {}),
      };
      const result = await userService.saveUser(safePayload);
      return res.json(result);
    }
    if (data.Op === 'DeleteUser') {
      const result = await userService.deleteUser(data.edit_userid);
      return res.json(result);
    }

    return res.status(400).json({ msgType: 'error', message: 'Unsupported operation.' });
  } catch (err) {
    console.error('[routes/user] Error:', err.message);
    return res.status(500).json({ msgType: 'error', message: 'Unable to complete user operation.' });
  }
});

module.exports = router;

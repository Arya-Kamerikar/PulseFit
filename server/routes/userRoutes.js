const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, updatePassword, deleteAccount } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect); // All routes protected

router.route('/profile')
  .get(getProfile)
  .put(updateProfile)
  .delete(deleteAccount);

router.put('/password', updatePassword);

module.exports = router;

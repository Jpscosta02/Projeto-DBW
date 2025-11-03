const express = require('express');
const router = express.Router();
const AccountController = require('../controller/AccountController');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'public/uploads/')
    },
    filename: function (req, file, cb) {
      cb(null, file.fieldname + '-' + Date.now())
    }
});
  
const upload = multer({ storage: storage });

router.get('/', AccountController.AccountGet);

router.post('/',AccountController.AccountPost);

router.post('/Logout',AccountController.AccountLogout);

router.post('/upload-image',upload.single('avatar'),AccountController.AccountImageUpload);

router.post('/update-image',upload.single('avatar'),AccountController.AccountImageUpadte);

module.exports = router; 
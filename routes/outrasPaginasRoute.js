const express = require('express');
const router = express.Router();
const outrasPaginasController = require('../controller/outrasPaginasController');

router.get('/TermsandConditions',outrasPaginasController.TermsandConditions);

router.get('/aboutus',outrasPaginasController.aboutus);

router.get('/tournaments',outrasPaginasController.tournaments);

router.get('/forum',outrasPaginasController.forum);

router.get('/index',outrasPaginasController.index);

router.get('/MobileAPP',outrasPaginasController.MobileAPP);

router.get('/plans',outrasPaginasController.plans);

router.get('/cart',outrasPaginasController.cart);

router.get('/cart2',outrasPaginasController.cart2);

router.get('/cart3',outrasPaginasController.cart3);

module.exports = router;
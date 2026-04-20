var express = require('express');
const forest_controlers = require('../controllers/forest');
var router = express.Router();

// Authentication check function
const secured = (req, res, next) => {
  if (req.user){
    return next();
  }
  res.redirect("/login");
}

/* --- VIEW ROUTES --- */

/* GET all forests (The Dashboard) */
router.get('/', forest_controlers.forest_view_all_Page);

/* GET detail page for one forest */
router.get('/detail', forest_controlers.forest_view_one_Page);

/* GET create forest page */
router.get('/create', secured, forest_controlers.forest_create_Page);

/* GET update forest page */
router.get('/update', secured, forest_controlers.forest_update_Page);

/* GET delete forest page */
router.get('/delete', secured, forest_controlers.forest_delete_Page);

module.exports = router;
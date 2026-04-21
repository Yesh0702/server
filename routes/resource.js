var express = require('express');
var router = express.Router();

// Require controller modules
var api_controller = require('../controllers/api');
var forest_controller = require('../controllers/forest');

// Authentication check function
const secured = (req, res, next) => {
  if (req.user){
    return next();
  }
  res.redirect("/login");
}

/// API ROUTE ///
router.get('/', api_controller.api);

/// FOREST ROUTES ///
router.post('/forests', secured, forest_controller.forest_create_post);
router.delete('/forests/:id', secured, forest_controller.forest_delete);
router.put('/forests/:id', secured, forest_controller.forest_update_put);
router.get('/forests/:id', forest_controller.forest_detail);
router.get('/forests', forest_controller.forest_list);

module.exports = router;
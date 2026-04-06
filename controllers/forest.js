var Forest = require('../models/forest');

// List of all Forests
exports.forest_list = async function(req, res) {
    try {
        const theForests = await Forest.find();
        res.send(theForests);
    } catch (err) {
        res.status(500);
        res.send(`{"error": ${err}}`);
    }
};

// Detail for a specific Forest
exports.forest_detail = function(req, res) {
    res.send('NOT IMPLEMENTED: Forest detail: ' + req.params.id);
};

// Handle Forest create on POST
exports.forest_create_post = function(req, res) {
    res.send('NOT IMPLEMENTED: Forest create POST');
};

// Handle Forest delete on DELETE
exports.forest_delete = function(req, res) {
    res.send('NOT IMPLEMENTED: Forest delete DELETE ' + req.params.id);
};

// Handle Forest update on PUT
exports.forest_update_put = function(req, res) {
    res.send('NOT IMPLEMENTED: Forest update PUT ' + req.params.id);
};
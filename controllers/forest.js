var Forest = require('../models/forest');

// --- API / JSON ENDPOINTS ---

// List of all Forests - GET /resource/forests
exports.forest_list = async function(req, res) {
    try {
        const theForests = await Forest.find();
        res.send(theForests);
    } catch (err) {
        res.status(500);
        res.send(`{"error": ${err}}`);
    }
};

// Detail for a specific Forest - GET /resource/forests/:id
exports.forest_detail = async function(req, res) {
    console.log("detail" + req.params.id)
    try {
        let result = await Forest.findById(req.params.id)
        res.send(result)
    } catch (error) {
        res.status(404)
        res.send(`{"error": document for id ${req.params.id} not found}`);
    }
};

// Handle Forest create on POST - POST /resource/forests
exports.forest_create_post = async function(req, res) {
    console.log(req.body)
    let document = new Forest();
    // These keys match the fields in your Schema
    document.forest_type = req.body.forest_type;
    document.location = req.body.location;
    document.area_sq_km = req.body.area_sq_km;
    try {
        let result = await document.save();
        res.send(result);
    } catch (err) {
        res.status(500);
        res.send(`{"error": ${err}}`);
    }
};

// Handle Forest update on PUT - PUT /resource/forests/:id
exports.forest_update_put = async function(req, res) {
    console.log(`update on id ${req.params.id} with body ${JSON.stringify(req.body)}`)
    try {
        let toUpdate = await Forest.findById(req.params.id)
        // Update properties if they are provided in the request body
        if (req.body.forest_type) toUpdate.forest_type = req.body.forest_type;
        if (req.body.location) toUpdate.location = req.body.location;
        if (req.body.area_sq_km) toUpdate.area_sq_km = req.body.area_sq_km;
        
        let result = await toUpdate.save();
        console.log("Success " + result)
        res.send(result)
    } catch (err) {
        res.status(500)
        res.send(`{"error": ${err}: Update for id ${req.params.id} failed`);
    }
};

// Handle Forest delete on DELETE - DELETE /resource/forests/:id
exports.forest_delete = async function(req, res) {
    console.log("delete " + req.params.id)
    try {
        let result = await Forest.findByIdAndDelete(req.params.id)
        res.send(result)
    } catch (err) {
        res.status(500)
        res.send(`{"error": Error deleting ${err}}`);
    }
};

// --- VIEW LOGIC (For Screenshot 7) ---

// Handle a show all view - GET /forests
exports.forest_view_all_Page = async function(req, res) {
    try {
        const theForests = await Forest.find();
        // Renders the forests.pug view and passes the DB results
        res.render('forests', { title: 'Forest Search Results', results: theForests });
    } catch (err) {
        res.status(500);
        res.send(`{"error": ${err}}`);
    }
};
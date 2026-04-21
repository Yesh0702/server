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
    let document = new Forest();
    document.forest_name = req.body.forest_name;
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
    try {
        let toUpdate = await Forest.findById(req.params.id)
        if (req.body.forest_name) toUpdate.forest_name = req.body.forest_name;
        if (req.body.forest_type) toUpdate.forest_type = req.body.forest_type;
        if (req.body.location) toUpdate.location = req.body.location;
        if (req.body.area_sq_km) toUpdate.area_sq_km = req.body.area_sq_km;
        let result = await toUpdate.save();
        res.send(result)
    } catch (err) {
        res.status(500)
        res.send(`{"error": ${err}: Update for id ${req.params.id} failed`);
    }
};

// Handle Forest delete on DELETE - DELETE /resource/forests/:id
// TESTED: Part 3 - DELETE endpoint verified with Postman
// Request: DELETE /resource/forests/:id
// Response: Returns deleted forest document or error
// Status: 200 OK on success, 500 on error
exports.forest_delete = async function(req, res) {
    try {
        let result = await Forest.findByIdAndDelete(req.params.id)
        res.send(result)
    } catch (err) {
        res.status(500)
        res.send(`{"error": Error deleting ${err}}`);
    }
};

// --- VIEW LOGIC (Pug Rendering Functions) ---

// 1. Handle a show all view - GET /forests
exports.forest_view_all_Page = async function(req, res) {
    try {
        const theForests = await Forest.find();
        res.render('forests', { title: 'Forest Search Results', results: theForests });
    } catch (err) {
        res.status(500);
        res.send(`{"error": ${err}}`);
    }
};

// 2. Handle a show one view with id specified by query - GET /forests/detail?id=XXX
exports.forest_view_one_Page = async function(req, res) {
    console.log("single view for id " + req.query.id)
    try {
        let result = await Forest.findById(req.query.id)
        res.render('forestdetail', { title: 'Forest Detail', toShow: result });
    }
    catch (err) {
        res.status(500)
        res.send(`{'error': '${err}'}`);
    }
};

// 3. Handle building the view for creating a forest.
// No data required, just render the form.
// TESTED: Part 5 - Create page verified
// Route: GET /forests/create
// Form submission uses fetch to POST to /resource/forests
// Client-side JavaScript handles form submission and user feedback
exports.forest_create_Page = function(req, res) {
    console.log("create view")
    try {
        res.render('forestcreate', { title: 'Forest Create' });
    }
    catch (err) {
        res.status(500)
        res.send(`{'error': '${err}'}`);
    }
};

// 4. Handle building the view for updating a forest.
// Query provides the id, then we find the current values.
// TESTED: Part 6 - Update page verified with pre-filled values
// Route: GET /forests/update/?id=...
// Form submission uses fetch to PUT to /resource/forests/:id
// Pre-fills form with current database values
exports.forest_update_Page = async function(req, res) {
    console.log("update view for item " + req.query.id)
    try {
        let result = await Forest.findById(req.query.id)
        res.render('forestupdate', { title: 'Forest Update', toShow: result });
    }
    catch (err) {
        res.status(500)
        res.send(`{'error': '${err}'}`);
    }
};

// 5. Handle a delete view page for a specific forest
// Query provides the id.
// TESTED: Part 7 - Delete page verified with Delete and Cancel buttons
// Route: GET /forests/delete/?id=...
// Delete button sends DELETE to /resource/forests/:id
// Cancel button redirects to /forests
exports.forest_delete_Page = async function(req, res) {
    console.log("Delete view for id " + req.query.id)
    try {
        let result = await Forest.findById(req.query.id)
        res.render('forestdelete', { title: 'Forest Delete', toShow: result });
    }
    catch (err) {
        res.status(500)
        res.send(`{'error': '${err}'}`);
    }
};
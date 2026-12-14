// External dependencies
const express = require('express')
const router = express.Router()


// CLEAR DATA
router.post('/clear-data', function (req, res) {
    req.session.destroy()
    res.redirect('/')
})

// log stuff - thanks Craig Abbott!

router.use((req, res, next) => {
    const log = {
        method: req.method,
        url: req.originalUrl, //URL of page
        data: req.session.data //all data held
    }
    console.log(JSON.stringify(log, null, 2)) // show all data as a dump in terminal
    next() // continue to next action

})

// GET FOLDER NAME - useful for relative templates
router.use('/', (req, res, next) => {
    req.folder = req.originalUrl.split('/')[1]; //folder, e.g. 'current'
    req.subfolder = req.originalUrl.split('/')[2]; //sub-folder e.g. 'service'
    res.locals.folder = req.folder; // what folder the url is
    res.locals.subfolder = req.subfolder; // what subfolder the URL is in
    console.log('folder : ' + res.locals.folder + ', subfolder : ' + res.locals.subfolder);
    next();
});

// Check current and previous - good for debugging
router.use('/', (req, res, next) => {
    res.locals.currentURL = req.originalUrl; //current screen
    res.locals.prevURL = req.get('Referrer'); // previous screen
    console.log('previous page is: ' + res.locals.prevURL + " and current page is " + res.locals.currentURL);
    next();
});


// ****************************************
// Route File Versions
// ****************************************

router.use('/mvp', require('./views/mvp/_routes'));
router.use('/iteration-1', require('./views/iteration-1/_routes'));
router.use('/iteration-1-2', require('./views/iteration-1-2/_routes'));
router.use('/iteration-1-3', require('./views/iteration-1-3/_routes'));
router.use('/sandbox', require('./views/sandbox/_routes'));
router.use('/sandbox-sort', require('./views/sandbox-sort/_routes'));
router.use('/concept-filter', require('./views/concept-filter/_routes'));
router.use('/concept-pagination', require('./views/concept-pagination/_routes'));
router.use('/concept-sortable', require('./views/concept-sortable/_routes'));
router.use('/concept-customise', require('./views/concept-customise/_routes'));
router.use('/concept-compare', require('./views/concept-compare/_routes'));
router.use('/concept-haloticket', require('./views/concept-haloticket/_routes'));
router.use('/concept-haloticket-v2', require('./views/concept-haloticket-v2/_routes'));
router.use('/concept-haloticket-v3', require('./views/concept-haloticket-v3/_routes'));
router.use('/concept-haloticket-testing', require('./views/concept-haloticket-testing/_routes'));
router.use('/iteration-2', require('./views/iteration-2/_routes'));
router.use('/iteration-3', require('./views/iteration-3/_routes'));
router.use('/iteration-3-1', require('./views/iteration-3-1/_routes'));
router.use('/iteration-3-2', require('./views/iteration-3-2/_routes'));
router.use('/concept-dashboard', require('./views/concept-dashboard/_routes'));
router.use('/concept-darkmode', require('./views/concept-darkmode/_routes'));
router.use('/concept-ticketmanage', require('./views/concept-ticketmanage/_routes'));
router.use('/concept-all', require('./views/concept-all/_routes'));
router.use('/issue-1', require('./views/issue-1/_routes'));
router.use('/issue-2', require('./views/issue-2/_routes'));
router.use('/issue-3', require('./views/issue-3/_routes'));
router.use('/issue-4', require('./views/issue-4/_routes'));
router.use('/issue-5', require('./views/issue-5/_routes'));
router.use('/issue-6', require('./views/issue-6/_routes'));
router.use('/issue-7', require('./views/issue-7/_routes'));
router.use('/issue-8', require('./views/issue-8/_routes'));
router.use('/issue-9', require('./views/issue-9/_routes'));
router.use('/issue-10', require('./views/issue-10/_routes'));

module.exports = router

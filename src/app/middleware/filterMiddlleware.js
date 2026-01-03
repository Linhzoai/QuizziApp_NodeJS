module.exports = function (req, res, next) {
    res.locals.filter = {
        limit: req.query.limit || 6,
        page: req.query.page || 1,
    }
    next();
}
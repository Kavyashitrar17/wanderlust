module.exports = (fn) => {
    // This is the correct signature for a regular route handler
    return function(req, res, next) { 
        fn(req, res, next).catch(next);
    }
};
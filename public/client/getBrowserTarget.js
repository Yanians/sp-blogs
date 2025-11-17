"use strict";
module.exports = function getBrowserTargets(isModern = false) {
    return isModern
        ? ['defaults', 'not IE 11', 'not OperaMini all']
        : ['>0.2%', 'not dead', 'not op_mini all'];
};

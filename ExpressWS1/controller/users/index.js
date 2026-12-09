const getusers = require('./getusers');
const register = require('./register');
const update = require('./update');
const deluser = require('./deluser');
const login = require('./login');
const me = require('./me');

module.exports = {
    getusers,
    register,
    update,
    deluser,
    login,
    me
}
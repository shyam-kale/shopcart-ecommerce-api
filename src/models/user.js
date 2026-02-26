const Sequelize = require('sequelize');
const db = require('../config/db_config');
const bcrypt = require('bcrypt');
const { SALT_ROUNDS } = require('../config/server_config');

const User = db.define('user', {
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: {
                msg: 'Please provide a valid email address'
            }
        }
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
            len: {
                args: [8, 100],
                msg: 'Password must be between 8 and 100 characters'
            },
            isStrongPassword(value) {
                // Check for at least one uppercase, one lowercase, one number
                const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
                if (!strongPasswordRegex.test(value)) {
                    throw new Error('Password must contain at least one uppercase letter, one lowercase letter, and one number');
                }
            }
        }
    }
}, {
    hooks: {
        beforeCreate: function (user) {
            const salt = bcrypt.genSaltSync(SALT_ROUNDS);
            user.password = bcrypt.hashSync(user.password, salt);
        }
    }
});

module.exports = User;
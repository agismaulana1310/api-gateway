const {User} = require('../../models');

exports.me = async (req, res) => {
    try {
        const user = await User.findOne({
            where: { email: req.email },
            attributes: ['id', 'name', 'email', 'role']
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

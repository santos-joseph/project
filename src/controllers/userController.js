import User from '../models/User.js';
import { validateUpdateUser } from '../utils/validations.js';

export const updateSettings = async (req, res, next) => {
  try {
    const { error, value } = validateUpdateUser(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    const user = await User.findByIdAndUpdate(req.user.id, value, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency,
        language: user.language,
        darkMode: user.darkMode,
        enableExpected: user.enableExpected,
        enableAlerts: user.enableAlerts,
      },
    });
  } catch (error) {
    next(error);
  }
};

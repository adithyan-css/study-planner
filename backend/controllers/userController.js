const User = require("../models/User");

exports.handleLogin = async (req, res) => {
  const { uid, email } = req.body;

  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize date

  let user = await User.findOne({ uid });

  // 🆕 First login ever
  if (!user) {
    user = await User.create({
      uid,
      email,
      streak: 1,
      lastLoginDate: today,
    });

    return res.json(user);
  }

  const last = new Date(user.lastLoginDate);
  last.setHours(0, 0, 0, 0);

  const diffDays = (today - last) / (1000 * 60 * 60 * 24);

  if (diffDays === 1) {
    // consecutive day
    user.streak += 1;
  } else if (diffDays > 1) {
    // missed day(s)
    user.streak = 1;
  }
  // diffDays === 0 → same day, do nothing

  user.lastLoginDate = today;
  await user.save();

  res.json(user);
};

const Subject = require("../models/Subject");


function calculateDuration(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  let startMinutes = sh * 60 + sm;
  let endMinutes = eh * 60 + em;

  // Handle overnight sessions (e.g. 10 PM → 2 AM)
  if (endMinutes <= startMinutes) {
    endMinutes += 24 * 60;
  }

  return endMinutes - startMinutes;
}

exports.createSubject = async (req, res) => {
  try {
    const { userId, name, startTime, endTime } = req.body;

    const durationMinutes = calculateDuration(startTime, endTime);

    const subject = new Subject({
      userId,
      name,
      startTime,
      endTime,
      durationMinutes,
    });

    await subject.save();
    res.status(201).json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


/**
 * READ all subjects for a user
 */
exports.getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ userId: req.params.userId });
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UPDATE subject
 */
exports.updateSubject = async (req, res) => {
  try {
    const updated = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * DELETE subject
 */
exports.deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

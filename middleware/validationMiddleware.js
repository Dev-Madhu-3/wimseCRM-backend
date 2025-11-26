// Validate lead data
exports.validateLead = (req, res, next) => {
  const { mobile, leadDetails, studentDetails, courseInterest } = req.body;
  
  if (!mobile || mobile.length !== 10) {
    return res.status(400).json({ message: 'Valid 10-digit mobile number is required' });
  }
  
  if (!leadDetails || !leadDetails.date || !leadDetails.time || !leadDetails.source) {
    return res.status(400).json({ message: 'Lead details with date, time, and source are required' });
  }
  
  if (!studentDetails || !studentDetails.name) {
    return res.status(400).json({ message: 'Student name is required' });
  }
  
  if (!courseInterest || !courseInterest.course) {
    return res.status(400).json({ message: 'Course interest is required' });
  }
  
  next();
};

// Validate follow-up data
exports.validateFollowUp = (req, res, next) => {
  const { date, time, followedBy, feedback, status } = req.body;
  
  if (!date) {
    return res.status(400).json({ message: 'Date is required' });
  }
  
  if (!time) {
    return res.status(400).json({ message: 'Time is required' });
  }
  
  if (!followedBy) {
    return res.status(400).json({ message: 'Followed by is required' });
  }
  
  if (!feedback) {
    return res.status(400).json({ message: 'Feedback is required' });
  }
  
  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }
  
  next();
};
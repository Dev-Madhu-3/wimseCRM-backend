const sequelize = require('../config/db');
const { User, Lead, FollowUp } = require('../models');
const bcrypt = require('bcrypt');

async function seed() {
  try {
    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synced successfully');
    
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      branch: 'Nellore'
    });
    
    // Create sample leads
    const lead1 = await Lead.create({
      mobile: '7382744791',
      leadDetails: {
        date: '2023-11-19',
        time: '14:30',
        source: 'meta leads',
        subSource: 'instagram',
        handle: 'madhu',
        branch: 'Nellore'
      },
      studentDetails: {
        name: 'hari kishor',
        mobile: '7382744791',
        whatsapp: '9553415556',
        email: 'kishorh358@gmail.com',
        location: 'nellore'
      },
      courseInterest: {
        course: 'b.sc',
        specialization: 'computer science',
        mode: 'distance',
        qualification: 'intermediate',
        status: 'pass',
        year: '2015-2017'
      },
      status: 'contacted',
      userId: admin.id
    });
    
    // Create follow-ups for lead1
    await FollowUp.create({
      date: '2023-11-19',
      time: '15:00',
      followedBy: 'madhu',
      feedback: 'looking for UGC approved university with affordable fee',
      status: 'next follow',
      nextFollowUpDate: '2023-11-22',
      nextFollowUpTime: '15:00',
      leadId: lead1.id
    });
    
    await FollowUp.create({
      date: '2023-11-22',
      time: '15:15',
      followedBy: 'madhu',
      feedback: 'he accept with university & fee interested to visit office',
      status: 'visit office',
      nextFollowUpDate: '2023-11-30',
      nextFollowUpTime: '22:00',
      leadId: lead1.id
    });
    
    // Create more sample leads
    const lead2 = await Lead.create({
      mobile: '9876543210',
      leadDetails: {
        date: '2023-11-20',
        time: '10:15',
        source: 'google ads',
        subSource: 'search',
        handle: 'ravi',
        branch: 'Hyderabad'
      },
      studentDetails: {
        name: 'suresh kumar',
        mobile: '9876543210',
        whatsapp: '9876543210',
        email: 'suresh@example.com',
        location: 'hyderabad'
      },
      courseInterest: {
        course: 'b.tech',
        specialization: 'computer science',
        mode: 'regular',
        qualification: 'intermediate',
        status: 'pass',
        year: '2016-2018'
      },
      status: 'qualified',
      userId: admin.id
    });
    
    await FollowUp.create({
      date: '2023-11-21',
      time: '11:30',
      followedBy: 'ravi',
      feedback: 'Interested in computer science engineering, looking for colleges with good placement records',
      status: 'next follow',
      nextFollowUpDate: '2023-11-25',
      nextFollowUpTime: '16:00',
      leadId: lead2.id
    });
    
    const lead3 = await Lead.create({
      mobile: '8765432109',
      leadDetails: {
        date: '2023-11-18',
        time: '16:45',
        source: 'referral',
        subSource: 'student',
        handle: 'priya',
        branch: 'Chennai'
      },
      studentDetails: {
        name: 'ananya sharma',
        mobile: '8765432109',
        whatsapp: '8765432109',
        email: 'ananya@example.com',
        location: 'chennai'
      },
      courseInterest: {
        course: 'bba',
        specialization: 'general',
        mode: 'regular',
        qualification: 'intermediate',
        status: 'pass',
        year: '2017-2019'
      },
      status: 'converted',
      userId: admin.id
    });
    
    await FollowUp.create({
      date: '2023-11-19',
      time: '10:00',
      followedBy: 'priya',
      feedback: 'Visited the office and showed interest in BBA program',
      status: 'visit office',
      nextFollowUpDate: '2023-11-20',
      nextFollowUpTime: '14:00',
      leadId: lead3.id
    });
    
    await FollowUp.create({
      date: '2023-11-20',
      time: '14:30',
      followedBy: 'priya',
      feedback: 'Decided to enroll in BBA program, completed admission formalities',
      status: 'converted',
      leadId: lead3.id
    });
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
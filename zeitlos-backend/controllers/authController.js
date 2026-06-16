const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const { sendResetOTPEmail } = require('../services/email.service');

// Generate JWT Helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'zeitlos_super_secret_key', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, phoneNumber } = req.body;

    if (!email || !password || !firstName) {
      res.status(400);
      throw new Error('Please enter all required fields');
    }

    // Check if user exists
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists with this email');
    }

    // Check if user exists by phone number
    if (phoneNumber) {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneNumber)) {
        res.status(400);
        throw new Error('Phone number must be exactly 10 digits and start with 6, 7, 8, or 9');
      }

      const phoneExists = await prisma.user.findUnique({
        where: { phoneNumber },
      });
      if (phoneExists) {
        res.status(400);
        throw new Error('Phone number is already registered');
      }
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user along with empty cart and wishlist
    const isAdmin = email === '9876543210' || email === '9999999999' || email === '8888888888' || phoneNumber === '9876543210' || phoneNumber === '9999999999' || phoneNumber === '8888888888' || email.toLowerCase() === 'admin@zeitlos.com';
    const user = await prisma.user.create({
      data: {
        email,
        phoneNumber: phoneNumber || null,
        passwordHash,
        firstName,
        lastName: lastName || '',
        role: isAdmin ? 'ADMIN' : 'USER',
        cart: {
          create: {},
        },
        wishlist: {
          create: {},
        },
      },
      select: {
        id: true,
        email: true,
        phoneNumber: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(201).json({
      id: user.id,
      email: user.email,
      phoneNumber: user.phoneNumber,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      token: generateToken(user.id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please enter email/phone and password');
    }

    // Find user by email or phone number
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email },
          { phoneNumber: email }
        ]
      },
    });

    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      let role = user.role;
      const isAdmin = email === '9876543210' || email === '9999999999' || email === '8888888888' || user.phoneNumber === '9876543210' || user.phoneNumber === '9999999999' || user.phoneNumber === '8888888888' || email.toLowerCase() === 'admin@zeitlos.com';
      
      // Auto-upgrade database role if user logged in with the designated admin number
      if (isAdmin && user.role !== 'ADMIN') {
        await prisma.user.update({
          where: { id: user.id },
          data: { role: 'ADMIN' },
        });
        role = 'ADMIN';
      }

      res.json({
        id: user.id,
        email: user.email,
        phoneNumber: user.phoneNumber,
        firstName: user.firstName,
        lastName: user.lastName,
        role: role,
        token: generateToken(user.id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email/phone or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        phoneNumber: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });

    if (user) {
      res.json(user);
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
    });

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const { firstName, lastName, email, phoneNumber, password } = req.body;

    const dataToUpdate = {};
    if (firstName) dataToUpdate.firstName = firstName;
    if (lastName) dataToUpdate.lastName = lastName;
    if (phoneNumber) dataToUpdate.phoneNumber = phoneNumber;
    
    if (email && email !== user.email) {
      // Check if email taken
      const emailExists = await prisma.user.findUnique({ where: { email } });
      if (emailExists) {
        res.status(400);
        throw new Error('Email is already in use');
      }
      dataToUpdate.email = email;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      dataToUpdate.passwordHash = await bcrypt.hash(password, salt);
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: dataToUpdate,
      select: {
        id: true,
        email: true,
        phoneNumber: true,
        firstName: true,
        lastName: true,
        role: true,
      },
    });

    res.json({
      id: updatedUser.id,
      email: updatedUser.email,
      phoneNumber: updatedUser.phoneNumber,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      role: updatedUser.role,
      token: generateToken(updatedUser.id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user / clear session
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = async (req, res, next) => {
  try {
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Request password reset OTP
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Please enter your email address' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
    }

    // Verify user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    // Rate Limiting Check: Max 3 OTP requests within 15 minutes
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
    const recentOTPsCount = await prisma.passwordResetOTP.count({
      where: {
        email,
        createdAt: {
          gte: fifteenMinutesAgo,
        },
      },
    });

    if (recentOTPsCount >= 3) {
      return res.status(429).json({
        success: false,
        message: 'Too many OTP requests. Please try again after 15 minutes.',
      });
    }

    // Generate secure 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiry

    // Delete old OTPs before creating a new one (Only one active OTP per email)
    await prisma.passwordResetOTP.deleteMany({
      where: { email },
    });

    // Hash OTP using bcrypt (10 rounds)
    const salt = await bcrypt.genSalt(10);
    const hashedOtp = await bcrypt.hash(otp, salt);

    // Save hashed OTP in database
    await prisma.passwordResetOTP.create({
      data: {
        email,
        otp: hashedOtp,
        expiresAt,
      },
    });

    // Send email via Resend — catch email errors so they don't crash the server
    try {
      await sendResetOTPEmail(email, otp);
    } catch (emailError) {
      console.error('[forgotPassword] Email dispatch failed:', emailError.message);
      // OTP is saved; return a service-level error rather than 500
      return res.status(503).json({
        success: false,
        message: 'OTP generated but email could not be delivered. Please check your RESEND_API_KEY configuration or try again later.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify password reset OTP
// @route   POST /api/auth/verify-reset-otp
// @access  Public
const verifyResetOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Please enter email and verification code' });
    }

    // Check if an OTP record exists for the email
    const otpRecord = await prisma.passwordResetOTP.findFirst({
      where: { email },
    });

    if (!otpRecord) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    // Check if OTP is expired
    if (new Date() > new Date(otpRecord.expiresAt)) {
      await prisma.passwordResetOTP.deleteMany({ where: { email } });
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    // Verify entered OTP matches hashed OTP using bcrypt.compare()
    const isMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid verification code' });
    }

    res.status(200).json({
      success: true,
      message: 'OTP verified',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, password } = req.body;

    if (!email || !otp || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Verify OTP again
    const otpRecord = await prisma.passwordResetOTP.findFirst({
      where: { email },
    });

    if (!otpRecord) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    if (new Date() > new Date(otpRecord.expiresAt)) {
      await prisma.passwordResetOTP.deleteMany({ where: { email } });
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    const isMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid verification code' });
    }

    // Validate password strength: min 8 chars, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long, containing at least one uppercase letter, one lowercase letter, and one number',
      });
    }

    // Hash the new password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Update user's password in database
    await prisma.user.update({
      where: { email },
      data: { passwordHash },
    });

    // Delete OTP from database
    await prisma.passwordResetOTP.deleteMany({
      where: { email },
    });

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
};

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './user.schema';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { BadRequestException } from '@nestjs/common';
import { randomBytes } from 'crypto';
import * as crypto from 'crypto';
import { UnauthorizedException } from '@nestjs/common';
import { Role } from 'src/enum/role.enum';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        private readonly jwtService: JwtService,
    ) {}


    async signup(email: string, password: string): Promise<User> {
        //make sure the email doesnt exist already
        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }
        //hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Generate random email verification token
        const emailVerificationToken = crypto.randomBytes(32).toString('hex');


          console.log(`Verify your email: http://localhost:3000/auth/verify-email?token=${emailVerificationToken}`);

        //create a new user
        const newUser = new this.userModel({
            email,
            password: hashedPassword,
            emailVerificationToken, 
            isEmailVerified: false,
             roles: [Role.User],
        });

        return await newUser.save();
    }



    async verifyEmail(token: string): Promise<User> {
        const user = await this.userModel.findOne({ emailVerificationToken: token });
        if (!user) {
            throw new BadRequestException('Invalid or expired token');
        }

        user.isEmailVerified = true;
        user.emailVerificationToken = undefined;
        return await user.save();
        
    }





async login(email: string, password: string): Promise<{ access_token: string;refresh_token:string;email: string; roles: string[] }> {
  // Find user by email
  const user = await this.userModel.findOne({ email });
  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }

  // Check if email is verified
  if (!user.isEmailVerified) {
    throw new UnauthorizedException('Please verify your email before logging in');
  }

  // Compare passwords
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new UnauthorizedException('Invalid credentials');
  }

  // Create JWT payload
  const payload = { sub: user._id, email: user.email ,roles: user.roles};

  // Sign and generate JWT token
  const access_token = this.jwtService.sign(payload, { expiresIn: '1h' });

  const refresh_token = this.jwtService.sign(payload, { 
  expiresIn: '7d',            // or '30d' as you prefer
  secret: process.env.JWT_REFRESH_SECRET,  // Use a separate secret from access token
});


  return { access_token, refresh_token, email: user.email, roles: user.roles };
}

async forgotPassword(email: string) {
  const user = await this.userModel.findOne({ email });
  if (!user) throw new BadRequestException('User not found');

  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 3600000); // 1 hour

  user.recoveryToken = token;
  user.recoveryTokenExpires = expires;
  await user.save();

  // Simulate sending email
  console.log(`Recovery link: http://localhost:3000/auth/reset-password?token=${token}`);

  return { message: 'Recovery email sent' };
}



async resetPassword(token: string, newPassword: string) {
  const user = await this.userModel.findOne({ recoveryToken: token });

  if (
    !user ||
    !user.recoveryTokenExpires ||
    user.recoveryTokenExpires < new Date()
  ) {
    throw new BadRequestException('Invalid or expired token');
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedPassword;
  user.recoveryToken = null;
  user.recoveryTokenExpires = null;
  await user.save();

  return { message: 'Password reset successful' };
}



}
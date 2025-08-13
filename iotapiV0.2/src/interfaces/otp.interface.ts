export interface IOtp {
  email: string;
  otp: number;
  otpExpiryTime: number;
  verified: boolean;
}

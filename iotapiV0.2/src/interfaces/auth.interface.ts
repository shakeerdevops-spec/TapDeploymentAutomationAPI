export interface IForgotPWD {
  password?: string;
  message: string;
}

export interface IResetPassword {
  message: string;
}
export interface IVerifyOTP {
  message: string;
  userId?: string;
}

export interface ILogin {
  message?: string;
  jwt?: string;
}

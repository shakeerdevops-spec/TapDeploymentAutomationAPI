// authMiddleware.js

import { AUTH_RESPONSE_MESSAGES, HttpStatusCodes, PASSPORT_STRATEGIES } from '@src/constants';
import { NextFunction, Request, Response } from 'express';

import { IUserDocument } from '@src/models/user.model';
import passport from 'passport';

const authCheck = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate(PASSPORT_STRATEGIES.JWT, { session: false }, (err: Error, user: IUserDocument) => {
    if (err) return next(err);
    if (!user)
      return res
        .status(HttpStatusCodes.UNAUTHORIZED)
        .json({ statusCode: HttpStatusCodes.UNAUTHORIZED, message: AUTH_RESPONSE_MESSAGES.UNAUTHORIZED });

    req.user = user;
    next();
  })(req, res, next);
};

const verifyUser = () => {};

export { authCheck, verifyUser };

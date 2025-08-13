import { APP_SECRET } from '@src/config';
import { AUTH_RESPONSE_MESSAGES } from '@src/constants';
import { UserService } from '@src/services';
import passport from 'passport';
import passportJWT from 'passport-jwt';
import passportLocal from 'passport-local';
import { validatePassword } from '.';

const LocalStrategy = passportLocal.Strategy;
const JWTStrategy = passportJWT.Strategy;
const ExtractJWT = passportJWT.ExtractJwt;

const userService = new UserService();

passport.use(
  new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    try {
      const user = await userService.getUserByEmail(email);
      const actualPassword = user?.password as string;
      if (user === null) {
        return done(null, false, { message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD });
      } else if (await validatePassword(password, actualPassword)) {
        return done(null, user);
      } else {
        return done(null, user, { message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD });
      }
    } catch (e: unknown) {
      return done(e);
    }
  }),
);

passport.use(
  new JWTStrategy(
    {
      jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
      secretOrKey: APP_SECRET,
    },
    async (jwtPayload, done) => {
      try {
        const user = await userService.getUserByEmail(jwtPayload.email);
        if (user) {
          return done(null, user);
        } else {
          return done(null, false);
        }
      } catch (error) {
        return done(error);
      }
    },
  ),
);

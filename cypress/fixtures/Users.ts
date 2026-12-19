/**
 * The credentials a scenario signs in with: one shared instance (a singleton).
 *
 * Starts on the app's admin account. A step can switch to other credentials
 * with setCredentials(); every later step in the same scenario then sees them.
 * reset() puts the admin account back. It runs before every scenario
 * (cypress/e2e/common/common.steps.ts), because module state survives between
 * scenarios in the same spec file and one scenario's user must not leak into
 * the next.
 */
export class Users {
  // The app's public demo account, documented in its README.
  private static readonly DEFAULT_USERNAME = "admin";
  private static readonly DEFAULT_PASSWORD = "password";

  private static instance: Users | undefined;

  private _username = Users.DEFAULT_USERNAME;
  private _password = Users.DEFAULT_PASSWORD;

  // Private, so the only way to get a Users is Users.Instance.
  private constructor() {}

  /** The one shared instance, created on first use. */
  static get Instance(): Users {
    Users.instance ??= new Users();
    return Users.instance;
  }

  get username(): string {
    return this._username;
  }

  get password(): string {
    return this._password;
  }

  setCredentials(username: string, password: string): this {
    this._username = username;
    this._password = password;
    return this;
  }

  /** Back to the admin account. */
  reset(): this {
    return this.setCredentials(Users.DEFAULT_USERNAME, Users.DEFAULT_PASSWORD);
  }
}

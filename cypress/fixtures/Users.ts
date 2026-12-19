/**
 * The user a scenario signs in as: one shared instance (a singleton).
 *
 * Every user shares one password, kept here, so steps and features only ever
 * name the user: "When user signs in with username "admin"". A step sets the
 * username with setUsername(); every later step sees it, including later
 * scenarios in the same spec file, since the instance lives as long as the
 * spec does.
 */
export class Users {
  // The app's public demo password, shared by every user.
  private static readonly PASSWORD = "password";

  private static instance: Users | undefined;

  private _username = "";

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
    return Users.PASSWORD;
  }

  setUsername(username: string): void {
    this._username = username;
  }
}

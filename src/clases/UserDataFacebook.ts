class UserDataFacebook {
  public app_id: string;
  public type: string;
  public application: string;
  public data_access_expires_at: Number;
  public expires_at: Number;
  public is_valid: Boolean;
  public issued_at: Number;
  public scopes: string[];
  public user_id: string;

  constructor() {
    this.app_id = "";
    this.application = "";
    this.data_access_expires_at = 0;
    this.expires_at = 0;
    this.is_valid = false;
    this.issued_at = 0;
    this.scopes = [];
    this.type = "";
    this.user_id = "";
  }

  public getAppId(): string {
    return this.app_id;
  }

  public setAppId(AppId: string): void {
    this.app_id = AppId;
  }
}

export default UserDataFacebook;

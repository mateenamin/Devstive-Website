export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user :string,
  token: string;
}

export interface LogoutResponse {
  message: string;
}

export interface ProfileRequest
{
  username : string,
  email: string,
  current_password: string,
  new_password: string
}
export interface ProfileResponse
{
    message: string,
    user: {
        username: string,
        email: string
    }
}
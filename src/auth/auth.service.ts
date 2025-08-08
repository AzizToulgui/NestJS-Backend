import { Injectable } from "@nestjs/common";

@Injectable({})
export class AuthService{
    signin(){
        return {msg: 'im signed in'}
    }

    signup(){
        return {msg: 'im signed up'}
    }
}
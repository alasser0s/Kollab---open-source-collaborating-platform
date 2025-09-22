import {Entity, Column, AfterLoad, AfterInsert, AfterUpdate} from "typeorm";
import { AuditModel } from "../../../../shared/common/AuditModel";

@Entity('users')
export class User extends AuditModel{
    @Column({type:"varchar", length:100})
    firstName : string;
    @Column({type:"varchar" , length: 100})
    lastName : string;
    @Column({type : "varchar" , length : 200 , nullable : true})
    fullname : string;
    @Column({type:"boolean" , default : true})
    isActive : boolean;
    @Column({type:"varchar"})
    Email : string;
    @Column({type:"varchar" , length : 50} )
    password : string;

    @AfterLoad()
    @AfterInsert()
    @AfterUpdate()
    FullUserName(){
    if(this.firstName && this.lastName){
        this.fullname = `${this.firstName} ${this.lastName}`
    }else if(this.firstName){
        this.fullname = `${this.firstName}`
    }else if(this.lastName){
        this.fullname = `${this.lastName}`
    }
    }
}
import {  CreateDateColumn , UpdateDateColumn , DeleteDateColumn} from "typeorm";
import { BaseModel } from "./BaseModel";

export abstract class AuditModel extends BaseModel{
    @CreateDateColumn({type:"timestamp"})
    createdAt : Date;

    @UpdateDateColumn({type:"timestamp"})
    updatedAt : Date;
    @DeleteDateColumn({type:"timestamp", nullable:true})
    deletedAt : Date;
}
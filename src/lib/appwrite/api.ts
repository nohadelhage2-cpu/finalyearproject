import{ID} from 'appwrite';

import type { INewUser } from "@/types";
import  { account } from './config'
//to connect with appwrite functionalities
export async function createUserAccount(user: INewUser){
    try{
     const newAccount = await account.create(
        ID.unique(),
        user.email,
        user.password,
        user.name
     )
    if(!newAccount) throw  Error;

    const avatarUrl = avatars.getInitials(user.name);

    const newUser = await saveUserToDB(
        {
            accountId: newAccount.$id,
            email: newAccount.email,
            name: newAccount.name,
            imageUrl: avatarUrl,
            usename: user.username,
        }
    )

      return newAccount;
    }catch(error){
     console.log(error);
     return error;
    }

export async function saveUserToDB(user: {
        accountId: string;
        email: string;
        name: string;
        imageUrl: string;
        usename?: string;


    
}){
    try{
        const newUser = await databases.createDocument(
            appwriteConfig.DatabaseId,
            appwriteConfig.UsersCollectionId,
            ID.unique(),
            user
        )
        return newUser;
    }
            catch(error){
                console.log(error);
            }
    }


}
}
    

import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi'; 
export default class ConnectingLwcWithSalesforceExample extends LightningElement {
    name;
    phone;

    handleNameChange(e) {
        this.name = e.target.value;
    }

    handlePhoneChange(e){
        this.phone = e.target.value;
    }

    handleSave(){
        if(this.name == null || this.phone == null){
            console.log('Please fill all the fields');
        }else{
            let fields ={
                Name: this.name,
                Phone: this.phone
            }

            let recordInput = {
                "apiName": "Account",
                "fields": fields
            }
            /* or you can write in this way also
            let record = {
              "apiName": "Account",
              "fields":{
                "Name": this.name,
                "Phone": this.phone
             } */

                createRecord(recordInput).then(account=>
                {
                    console.log(account);
                }).catch(error=>{
                    console.log(error);
                })
          
        }
      
    }
    




}
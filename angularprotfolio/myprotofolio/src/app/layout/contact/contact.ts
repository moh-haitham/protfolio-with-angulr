import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Ibasics, IContact } from '../../core/models/contact.model';
import { ContactService } from '../../core/service/contact.service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class  Contact implements OnInit {
 basicsdatas!:Ibasics[];
 contactdatas!: IContact[];
  constructor( private _contactService:ContactService ,
    private _cdr:ChangeDetectorRef) { }



msg='please insert required datd'
displayMSG=false;

onSubmit(myForm: NgForm) {
  if (myForm.valid) {
    console.log("البيانات اللي هتتبعت:", myForm.value); // ضيف ده عشان تتأكد إن الداتا مقروءة صح

    const dataToSend = {
      name_cont: myForm.value.fullname,
      email_cont: myForm.value.email,
      serv_cont: myForm.value.selectserv,
      mess_cont: myForm.value.askhelp
    };

    this._contactService.postContact(dataToSend as any).subscribe({
      next: (res) => {
        console.log("تم الحفظ في الداتابيز:", res);
        this.msg = 'تم إرسال رسالتك بنجاح!';
        this.displayMSG = true;
        myForm.resetForm();
      },
      error: (err) => {
        console.error("error detail:", err);
        this.msg = err.error.error || 'حدث خطأ في الإرسال';
        this.displayMSG = true;
      }
    });
  }
}






  ngOnInit() {

    this ._contactService.getbasics().subscribe({
      next:(res)=>{
        this.basicsdatas=res;
         this._cdr.detectChanges();
      },
      error:(err)=>{
        console.log(err);
      }
    })



  }
}

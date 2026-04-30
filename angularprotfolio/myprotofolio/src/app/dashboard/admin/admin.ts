import { Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/service/contact.service';
import { IContact } from '../../core/models/contact.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  // إذا دمجت الـ CSS في الـ HTML، يفضل تخلي الـ styleUrl فاضي أو تمسحه
  styleUrls: []
})
export class Admin implements OnInit {
  // هذا المتغير يجب أن يطابق الموجود في الـ HTML
  allMessages: IContact[] = [];
  totalCustomers: number = 48;

  constructor(private _contactService: ContactService) {}

  ngOnInit() {
    this.loadMessages();
  }

  loadMessages() {
    this._contactService.getContact().subscribe({
      next: (res: IContact[]) => {
        this.allMessages = res;
      },
      error: (err) => console.log('خطأ في جلب البيانات:', err)
    });
  }

  deleteMsg(id: string) {
    if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
      this._contactService.deleteContact(id).subscribe({
        next: () => {
          this.loadMessages(); // إعادة تحميل الرسائل بعد الحذف
        },
        error: (err) => console.log('خطأ أثناء الحذف:', err)
      });
    }
  }
}

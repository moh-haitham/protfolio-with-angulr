import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AboutService } from '../../core/service/about.service';
import { Iabout, Ifounder } from '../../core/models/about.model';

@Component({
  selector: 'app-dashabout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './dashabout.html',
  styleUrl: './dashabout.css',
})
export class Dashabout implements OnInit {
  AboutPageForms!: FormGroup;
  dashAbout!: Iabout; // استخدام الـ Interface لضمان النوع
  allFounders: Ifounder[] = [];
  editingFounderIndex: number | null = null;
  successMsg: string = '';

  constructor(private _AboutService: AboutService) {}

  get foundersArray(): FormArray {
    return this.AboutPageForms.get('founders') as FormArray;
  }

  ngOnInit() {
    this.AboutPageForms = new FormGroup({
      title_about: new FormControl(''),
      icon_about: new FormControl(''),
      p_about: new FormControl(''),
      founders: new FormArray([])
    });

    this.loadAllData();
  }

  loadAllData() {
    // تحميل بيانات القصة
    this._AboutService.getAboutData().subscribe({
      next: (res) => {
        if (res.length > 0) {
          this.dashAbout = res[0];
          this.AboutPageForms.patchValue({
            title_about: this.dashAbout.title_about,
            p_about: this.dashAbout.p_about,
          });
        }
      }
    });

    // تحميل بيانات المؤسسين بشكل منفصل لتسمع صح
    this._AboutService.getFounderData().subscribe({
      next: (res) => {
        this.allFounders = res;
        this.foundersArray.clear();
        res.forEach((founder) => {
          this.foundersArray.push(new FormGroup({
            name_creater: new FormControl(founder.name_creater),
            icon_creater: new FormControl(founder.icon_creater),
            title_creater: new FormControl(founder.title_creater),
          }));
        });
      }
    });
  }

  showStatus(msg: string) {
    this.successMsg = msg;
    setTimeout(() => this.successMsg = '', 3500);
  }

  onAboutFileChange(event: any) {
    if (event.target.files.length > 0) {
      this.AboutPageForms.patchValue({ icon_about: event.target.files[0] });
    }
  }

  onFounderFileChange(event: any, index: number) {
    if (event.target.files.length > 0) {
      this.foundersArray.at(index).patchValue({ icon_creater: event.target.files[0] });
    }
  }

  saveStory() {
    const formData = new FormData();
    formData.append('p_about', this.AboutPageForms.get('p_about')?.value);
    formData.append('title_about', this.AboutPageForms.get('title_about')?.value);

    const file = this.AboutPageForms.get('icon_about')?.value;
    if (file instanceof File) formData.append('icon_about', file);

    this._AboutService.putAboutData(this.dashAbout._id, formData).subscribe({
      next: () => this.showStatus('تم تحديث بيانات القصة بنجاح ✅'),
      error: () => this.showStatus('خطأ في الاتصال بالسيرفر ❌')
    });
  }

  saveFounder(index: number) {
    const founderForm = this.foundersArray.at(index);
    const founderId = this.allFounders[index]?._id; // الـ ID الحقيقي من قاعدة البيانات

    const formData = new FormData();
    formData.append('name_creater', founderForm.get('name_creater')?.value);
    formData.append('title_creater', founderForm.get('title_creater')?.value);

    const file = founderForm.get('icon_creater')?.value;
    if (file instanceof File) formData.append('icon_creater', file);

    if (founderId) {
      this._AboutService.putFounderData(founderId, formData).subscribe({
        next: () => {
          this.showStatus('تم تحديث المؤسس بنجاح ✅');
          this.editingFounderIndex = null;
        }
      });
    } else {
      // لو مؤسس جديد لسه متسجلش في الـ DB
      this._AboutService.postFounderData(formData).subscribe({
        next: () => {
          this.showStatus('تم إضافة مؤسس جديد ✅');
          this.loadAllData();
          this.editingFounderIndex = null;
        }
      });
    }
  }

  addFounder() {
    this.foundersArray.push(new FormGroup({
      name_creater: new FormControl(''),
      icon_creater: new FormControl(''),
      title_creater: new FormControl(''),
    }));
    this.editingFounderIndex = this.foundersArray.length - 1;
  }

  removeFounder(index: number) {
    const founderId = this.allFounders[index]?._id;
    if (confirm('هل أنت متأكد من الحذف النهائي؟')) {
      if (founderId) {
        this._AboutService.deleteFounderData(founderId).subscribe(() => {
          this.loadAllData();
          this.showStatus('تم الحذف من السيرفر ✅');
        });
      } else {
        this.foundersArray.removeAt(index);
      }
    }
  }

  enableEdit(index: number) {
    this.editingFounderIndex = index;
  }
}

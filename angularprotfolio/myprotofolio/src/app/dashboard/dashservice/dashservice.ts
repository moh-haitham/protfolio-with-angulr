import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServiceService } from '../../core/service/service.service';
import { Iserv, Igall } from '../../core/models/service.model';

@Component({
  selector: 'app-dashservice',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './dashservice.html',
})
export class Dashservice implements OnInit {
  ServicePageForm!: FormGroup;
  servicesList: any[] = []; // لتخزين الـ IDs والبيانات القادمة من السيرفر
  galleryList: any[] = [];
  successMsg: string = '';

  constructor(private _ServiceService: ServiceService) {}

  ngOnInit() {
    this.ServicePageForm = new FormGroup({
      services: new FormArray([]),
      gallery: new FormArray([])
    });

    this.loadAllData();
  }

  // Getters للوصول للمصفوفات في الـ HTML
  get servicesArray() { return this.ServicePageForm.get('services') as FormArray; }
  get galleryArray() { return this.ServicePageForm.get('gallery') as FormArray; }

  loadAllData() {
    // 1. تحميل الخدمات
    this._ServiceService.getServices().subscribe(res => {
      this.servicesList = res;
      this.servicesArray.clear();
      res.forEach(s => this.addServiceToForm(s));
    });

    // 2. تحميل المشاريع
    this._ServiceService.getGall().subscribe(res => {
      this.galleryList = res;
      this.galleryArray.clear();
      res.forEach(g => this.addGalleryToForm(g));
    });
  }

  // إضافة حقول للـ FormArray
  addServiceToForm(data?: any) {
    this.servicesArray.push(new FormGroup({
      name_project: new FormControl(data?.name_project || ''),
      descrip_project: new FormControl(data?.descrip_project || ''),
      icon_project: new FormControl(null)
    }));
  }

  addGalleryToForm(data?: any) {
    this.galleryArray.push(new FormGroup({
      title_gal: new FormControl(data?.title_gal || ''),
      desc_gal: new FormControl(data?.desc_gal || ''),
      icon_gal: new FormControl(null)
    }));
  }

  // معالجة رفع الملفات
  onFileChange(event: any, index: number, type: 'service' | 'gallery') {
    const file = event.target.files[0];
    if (file) {
      const array = type === 'service' ? this.servicesArray : this.galleryArray;
      const controlName = type === 'service' ? 'icon_project' : 'icon_gal';
      array.at(index).get(controlName)?.setValue(file);
    }
  }

  // --- عمليات الحفظ والتعديل ---

  saveService(index: number) {
    const formGroup = this.servicesArray.at(index);
    const id = this.servicesList[index]?._id;
    const formData = new FormData();
    formData.append('name_project', formGroup.get('name_project')?.value);
    formData.append('descrip_project', formGroup.get('descrip_project')?.value);
    if (formGroup.get('icon_project')?.value) {
      formData.append('icon_project', formGroup.get('icon_project')?.value);
    }

    if (id) {
      this._ServiceService.putService(formData, id).subscribe(() => this.showStatus('تم تحديث الخدمة ✅'));
    } else {
      this._ServiceService.postServices(formData).subscribe(() => {
        this.showStatus('تم إضافة خدمة جديدة ✅');
        this.loadAllData();
      });
    }
  }

  saveGallery(index: number) {
    const formGroup = this.galleryArray.at(index);
    const id = this.galleryList[index]?._id;
    const formData = new FormData();
    formData.append('title_gal', formGroup.get('title_gal')?.value);
    formData.append('desc_gal', formGroup.get('desc_gal')?.value);
    if (formGroup.get('icon_gal')?.value) {
      formData.append('icon_gal', formGroup.get('icon_gal')?.value);
    }

    if (id) {
      this._ServiceService.putGall(id, formData).subscribe(() => this.showStatus('تم تحديث المشروع ✅'));
    } else {
      this._ServiceService.postGall(formData).subscribe(() => {
        this.showStatus('تم إضافة مشروع جديد ✅');
        this.loadAllData();
      });
    }
  }

  // --- عمليات الحذف ---

  deleteService(index: number) {
    const id = this.servicesList[index]?._id;
    if (id && confirm('حذف الخدمة نهائياً؟')) {
      this._ServiceService.deleteService(id).subscribe(() => this.loadAllData());
    } else {
      this.servicesArray.removeAt(index);
    }
  }

  deleteGallery(index: number) {
    const id = this.galleryList[index]?._id;
    if (id && confirm('حذف المشروع نهائياً؟')) {
      this._ServiceService.deleteGall(id).subscribe(() => this.loadAllData());
    } else {
      this.galleryArray.removeAt(index);
    }
  }

  showStatus(msg: string) {
    this.successMsg = msg;
    setTimeout(() => this.successMsg = '', 3000);
  }
}

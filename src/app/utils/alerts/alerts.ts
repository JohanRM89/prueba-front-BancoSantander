import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  showMessage(
    title: string,
    text: string,
    icon: 'success' | 'error' | 'warning' | 'info' | 'question' = 'info'
  ) {
    return Swal.fire({
      position: 'top-end',
      title,
      text,
      icon,
      timer: 1500,
      showConfirmButton: false,
       customClass: {
        popup: 'rounded-xl bg-base-100 shadow-xl border border-base-300 w-80',
        title: 'text-lg font-bold text-primary',
        htmlContainer: 'text-sm text-base-content',
        confirmButton: 'btn btn-primary',
      },
      buttonsStyling: false 
    });
  }

  showConfirm(title: string, text: string, icon: 'warning' | 'question' = 'question') {
    return Swal.fire({
          title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonText: 'Sí',
      cancelButtonText: 'No',
      customClass: {
        popup: 'rounded-xl bg-base-100 shadow-xl border border-base-300 w-96',
        title: 'text-lg font-bold text-primary',
        htmlContainer: 'text-sm text-base-content',
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-error ml-2'
      },
      buttonsStyling: false
    });
  }
}

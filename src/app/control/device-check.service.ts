import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';

@Injectable({
  providedIn: 'root'
})
export class DeviceCheckService {
  constructor(private deviceDetectorService: DeviceDetectorService, private router: Router) {}
  checkDeviceAndRedirect(): void {
    const isMobile = this.deviceDetectorService.isMobile();
    const isTablet = this.deviceDetectorService.isTablet();

    if (!isMobile && !isTablet) {
      this.router.navigate(['/acces-restreint']);
    }
  }
}

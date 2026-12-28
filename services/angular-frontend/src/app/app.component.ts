import {AfterViewInit, Component, DestroyRef, inject, ChangeDetectionStrategy} from '@angular/core';
import {EventType, Router, RouterOutlet} from '@angular/router';
import {MatIconRegistry} from "@angular/material/icon";
import {AuthService} from "./common/auth.service";
import {NavbarComponent} from "./navbar/navbar.component";
import {FeaturesService} from "./common/features.service";
import {DateAdapter} from "@angular/material/core";
import {TranslocoService} from "@jsverse/transloco";
import {takeUntilDestroyed} from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {

  private readonly dateAdapter = inject(DateAdapter<Date>)
  private readonly transloco = inject(TranslocoService)
  private readonly destroyRef = inject(DestroyRef)

  constructor(
    private readonly auth: AuthService,
    private readonly features: FeaturesService,
    private readonly router: Router,
    iconRegistry: MatIconRegistry) {
    iconRegistry.setDefaultFontSetClass('material-symbols-outlined')
    this.transloco.langChanges$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(
      {
        next: (lang) => this.dateAdapter.setLocale(this.getMaterialLocale(lang))
      }
    );
  }

  private getMaterialLocale(lang: string) {
    const locales: Record<string, string> = {
      en: 'en-GB',
      de: 'de-CH',
    }

    return locales[lang] ?? lang
  }

  ngAfterViewInit() {
    // refresh auth info on every navigation event (and implicitly redirect to login page on bad auth)
    this.router.events.subscribe((e) => {
      if (e.type == EventType.NavigationEnd && !e.url.startsWith('/login')) {
        this.auth.fetch()
        this.features.fetch()
      }
    })
  }

}

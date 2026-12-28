import {ApplicationConfig, isDevMode} from '@angular/core';
import {provideRouter, withHashLocation} from '@angular/router';

import {routes} from './app.routes';
import {provideHttpClient, withInterceptorsFromDi, withXhr} from "@angular/common/http";
import {provideTokenInterceptor} from "./common/token.interceptor";
import {provideContentTypeInterceptor} from "./common/contenttype.interceptor";
import {provideRetoast} from "ngx-retoast";
import {TranslocoHttpLoader} from './transloco-loader';
import {provideTransloco} from '@jsverse/transloco';
import {providePaginatorI18n} from "./common/paginator-i18n.provider";
import {provideDateAdapters} from "./common/monday-date-adapter";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation()),
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
    provideTokenInterceptor(),
    provideContentTypeInterceptor(),
    provideRetoast(),
    provideHttpClient(withXhr()),
    ...provideDateAdapters(),
    provideTransloco({
      config: {
        availableLangs: ['de', 'en'],
        defaultLang: 'en',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader
    }),
    providePaginatorI18n(),
  ]
};

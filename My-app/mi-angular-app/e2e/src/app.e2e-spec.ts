import { browser, by, element } from 'protractor';

describe('mi-angular-app E2E Tests', () => {
  it('should display the app title', () => {
    browser.get('/');
    expect(element(by.css('app-root h1')).getText()).toEqual('Welcome to mi-angular-app!');
  });

  it('should navigate to example component', () => {
    browser.get('/');
    element(by.css('a[href="/example"]')).click();
    expect(browser.getCurrentUrl()).toContain('/example');
  });
});
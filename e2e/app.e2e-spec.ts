import { NumberTalkerPage } from './app.po';

describe('number-talker App', () => {
  let page: NumberTalkerPage;

  beforeEach(() => {
    page = new NumberTalkerPage();
  });

  it('should display welcome message', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('Welcome to app!');
  });
});

import { LoginPage } from '../pages/LoginPage';
import { WaitUtils } from '../pages/WaitUtils';
import { IWorld } from '@cucumber/cucumber';

export class TestContext {
  loginPage: LoginPage;
  waitUtils: WaitUtils;

  constructor(world: IWorld) {
    this.loginPage = new LoginPage(world.page);
    this.waitUtils = new WaitUtils(world.page);
  }
}

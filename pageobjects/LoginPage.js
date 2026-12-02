class LoginPage {

constructor(page){
    this.page = page;
    this.email = page.locator("#userEmail");
    this.password = page.locator("[type='password']");
    this.logInButton = page.locator(".btn.btn-block.login-btn");
}

async goTo(){
     await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   
}


async validLogin(email,password){

    await this.email.fill(email);
    await this.password.fill(password);
    await this.logInButton.click();
    await this.page.locator(".card-body b").first().waitFor();
}






}
module.exports = {LoginPage}
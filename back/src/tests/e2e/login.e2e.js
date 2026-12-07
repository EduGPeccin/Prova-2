const { Builder, By, until } = require("selenium-webdriver");
const assert = require("node:assert/strict");

const URL = "http://localhost:5173/login";

async function preencherLogin(driver, email, password) {
  const campoEmail = await driver.findElement(By.name("email"));
  const campoSenha = await driver.findElement(By.name("password"));

  await campoEmail.clear();
  await campoEmail.sendKeys(email);

  await campoSenha.clear();
  await campoSenha.sendKeys(password);

  await driver.findElement(By.css('button[type="submit"]')).click();
}

async function executarTeste() {
  const email = process.env.E2E_EMAIL;
  const senha = process.env.E2E_PASSWORD;

  if (!email || !senha) {
    throw new Error("Defina E2E_EMAIL e E2E_PASSWORD.");
  }

  const driver = await new Builder().forBrowser("chrome").build();

  try {
    // Abre a tela de login
    await driver.get(URL);

    await driver.wait(until.elementLocated(By.name("email")), 10000);

    console.log("Tela de login carregada.");

    // TESTE 1: login com senha incorreta
    await preencherLogin(driver, email, "senha-incorreta-teste");

    const alerta = await driver.wait(
      until.elementLocated(By.css(".alert")),
      10000,
    );

    await driver.wait(
      until.elementTextContains(alerta, "Credenciais inválidas"),
      10000,
    );

    console.log("PASSOU: login inválido apresenta mensagem de erro.");

    // TESTE 2: login com credenciais válidas
    await preencherLogin(driver, email, senha);

    await driver.wait(until.urlContains("/dashboard"), 15000);

    const urlAtual = await driver.getCurrentUrl();

    assert.ok(
      urlAtual.endsWith("/dashboard"),
      "O usuário não foi redirecionado ao dashboard.",
    );

    console.log("PASSOU: login válido redireciona para /dashboard.");
  } catch (erro) {
    console.error("FALHOU:", erro.message);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
}

executarTeste();

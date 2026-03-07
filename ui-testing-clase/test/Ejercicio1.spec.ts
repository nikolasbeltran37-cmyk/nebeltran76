import { test, expect } from '@playwright/test';

test('formulario de login: validación de campos requeridos', async ({ page }) => { 

  await page.goto('file:///C:/Users/sala3/Downloads/67001076/67001076/index.html'); 

  await page.click('button[type="submit"]'); 

  await expect(page.getByText('El correo es obligatorio')).toBeVisible(); 

  await expect(page.getByText('La contraseña es obligatoria')).toBeVisible(); 

}); 


test('formulario de login: credenciales válidas', async ({ page }) => { 

  await page.goto('file:///C:/Users/sala3/Downloads/67001076/67001076/index.html'); 

  await page.fill('#email', 'usuario@test.com'); 

  await expect(page).toHaveURL(/.*dashboard/); 

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible(); 

});

test('prueba básica', async ({ page }) => {
  await page.goto('file:///C:/Users/sala3/Downloads/67001076/67001076/index.html');
  await expect(page).toHaveTitle(/Example/);
});



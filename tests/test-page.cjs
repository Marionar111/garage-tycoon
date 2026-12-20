// Regenerate the standalone test entry with node tests/test-page.cjs after HTML edits.
const fs=require('node:fs'),path=require('node:path');
function testPage(html){
 return html.replace('<html lang="ru">','<html lang="ru" data-bank="test">')
  .replace('<title>Гаражи и бабки</title>','<base href="../"><title>Гаражи и бабки · Тест</title>')
  .replace('application-name" content="Гаражи и бабки"', 'application-name" content="Гаражи и бабки · Тест"')
  .replace('apple-mobile-web-app-title" content="Гаражи и бабки"', 'apple-mobile-web-app-title" content="Гаражи · Тест"')
  .replace(/<link rel="manifest"[^>]+>\s*<script>[\s\S]*?<\/script>/,'<link rel="manifest" href="./test.webmanifest?v=2">')
}
module.exports=testPage;
if(require.main===module){
 const root=path.join(__dirname,'..');
 fs.mkdirSync(path.join(root,'test'),{recursive:true});
 fs.writeFileSync(path.join(root,'test/index.html'),testPage(fs.readFileSync(path.join(root,'index.html'),'utf8')))
}

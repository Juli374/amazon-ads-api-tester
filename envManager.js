const fs = require('fs');
const path = require('path');

const ENV_PATH = path.join(__dirname, '.env');

// Обновить значение в .env файле
function updateEnvVariable(key, value) {
  try {
    let envContent = '';

    // Читаем текущий .env файл
    if (fs.existsSync(ENV_PATH)) {
      envContent = fs.readFileSync(ENV_PATH, 'utf8');
    }

    // Проверяем, существует ли уже эта переменная
    const regex = new RegExp(`^${key}=.*$`, 'm');

    if (regex.test(envContent)) {
      // Обновляем существующую переменную
      envContent = envContent.replace(regex, `${key}=${value}`);
    } else {
      // Добавляем новую переменную в конец файла
      if (envContent && !envContent.endsWith('\n')) {
        envContent += '\n';
      }
      envContent += `${key}=${value}\n`;
    }

    // Записываем обратно в файл
    fs.writeFileSync(ENV_PATH, envContent, 'utf8');

    // Обновляем process.env для текущего процесса
    process.env[key] = value;

    console.log(`✅ ${key} сохранен в .env файл`);
    return true;
  } catch (error) {
    console.error(`❌ Ошибка при обновлении ${key}:`, error.message);
    return false;
  }
}

// Обновить несколько переменных одновременно
function updateMultipleEnvVariables(variables) {
  const results = {};

  for (const [key, value] of Object.entries(variables)) {
    results[key] = updateEnvVariable(key, value);
  }

  return results;
}

// Прочитать значение из .env
function getEnvVariable(key) {
  return process.env[key] || null;
}

// Проверить, все ли необходимые переменные заполнены
function checkRequiredVariables(requiredVars) {
  const missing = [];

  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      missing.push(varName);
    }
  }

  return {
    allPresent: missing.length === 0,
    missing: missing
  };
}

module.exports = {
  updateEnvVariable,
  updateMultipleEnvVariables,
  getEnvVariable,
  checkRequiredVariables
};

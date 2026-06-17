/**
 * Утилиты для работы с номерами телефонов
 */

/**
 * Удаляет все символы кроме цифр из номера телефона
 */
export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Нормализует номер телефона к формату +79996661313
 */
export function normalizePhone(phone: string): string {
  const cleaned = cleanPhone(phone);

  if (cleaned.startsWith('8') && cleaned.length === 11) {
    return '+7' + cleaned.slice(1);
  }

  if (cleaned.startsWith('7') && cleaned.length === 11) {
    return '+' + cleaned;
  }

  if (cleaned.length === 10) {
    return '+7' + cleaned;
  }

  if (phone.startsWith('+7') && cleaned.length === 11) {
    return '+7' + cleaned.slice(1);
  }

  return phone;
}

/**
 * Форматирует номер телефона для отображения в формате +7-(999)-666-13-13
 */
export function formatPhoneDisplay(phone: string): string {
  const normalized = normalizePhone(phone);
  const normalizedCleaned = cleanPhone(normalized);

  if (normalizedCleaned.length === 11 && normalizedCleaned.startsWith('7')) {
    const digits = normalizedCleaned.slice(1);
    return `+7-(${digits.slice(0, 3)})-${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8, 10)}`;
  }

  return phone;
}

/**
 * Проверяет, является ли номер телефона валидным российским номером
 */
export function isValidRussianPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  const cleanedNormalized = cleanPhone(normalized);

  if (cleanedNormalized.length !== 11 || !cleanedNormalized.startsWith('7')) {
    return false;
  }

  const operatorCode = cleanedNormalized.slice(1, 4);
  return operatorCode.startsWith('9');
}

/**
 * Форматирует номер при вводе пользователем
 * Применяет форматирование в реальном времени
 */
export function formatPhoneInput(value: string): string {
  const cleaned = cleanPhone(value);

  if (cleaned.length === 0) return '';

  if (cleaned.length <= 11) {
    let formatted = '+7';

    if (cleaned.length > 1) {
      const startIndex = cleaned.startsWith('7') || cleaned.startsWith('8') ? 1 : 0;
      const digits = cleaned.slice(startIndex);

      if (digits.length > 0) {
        formatted += '-(';
        formatted += digits.slice(0, 3);

        if (digits.length > 3) {
          formatted += ')-';
          formatted += digits.slice(3, 6);

          if (digits.length > 6) {
            formatted += '-';
            formatted += digits.slice(6, 8);

            if (digits.length > 8) {
              formatted += '-';
              formatted += digits.slice(8, 10);
            }
          }
        } else {
          if (digits.length === 3) {
            formatted += ')';
          }
        }
      }
    }

    return formatted;
  }

  return value;
}
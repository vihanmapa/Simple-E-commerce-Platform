export const formatCardNumber = (value: string) => {
    const regex = /^(\d{0,4})(\d{0,4})(\d{0,4})(\d{0,4})$/g;
    const onlyNumbers = value.replace(/[^\d]/g, '');

    return onlyNumbers.replace(regex, (_regex, $1, $2, $3, $4) =>
        [$1, $2, $3, $4].filter((group) => !!group).join(' ')
    );
};

export const formatExpiryDate = (value: string) => {
    const onlyNumbers = value.replace(/[^\d]/g, '');
    if (onlyNumbers.length >= 2) {
        return `${onlyNumbers.slice(0, 2)}/${onlyNumbers.slice(2, 4)}`;
    }
    return onlyNumbers;
};

export const formatCVC = (value: string) => {
    return value.replace(/[^\d]/g, '').slice(0, 4);
};

export const validateLuhn = (cardNumber: string) => {
    const digits = cardNumber.replace(/[^\d]/g, '');
    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits.charAt(i), 10);

        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        isEven = !isEven;
    }

    return sum % 10 === 0;
};

export const validateExpiry = (expiry: string) => {
    if (!expiry.includes('/')) return false;
    const [month, year] = expiry.split('/');

    if (!month || !year || month.length !== 2 || year.length !== 2) return false;

    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    const expMonth = parseInt(month, 10);
    const expYear = parseInt(year, 10);

    if (expMonth < 1 || expMonth > 12) return false;

    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;

    return true;
};

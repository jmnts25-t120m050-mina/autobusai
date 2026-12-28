export const consts = {
  PHONE_REGEX: /^\+370\d{8}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  // Kodas saugomas kaip skaičius, todėl negali prasidėti nuliu
  COMPANY_CODE_REGEX: /^[1-9]\d{5,11}$/,
  MIN_STOPS: 2,
  MIN_PASSWORD: 6,

  REQUIRED_VALID_ERROR: 'Šis laukas yra privalomas.',
  EMAIL_VALID_ERROR: 'Netinkamas el. pašto adresas.',
  PHONE_VALID_ERROR: 'Tel. numeris turi prasidėti +370 ir po jo turėti 8 skaitmenis.',
  COMPANY_CODE_VALID_ERROR: 'Įmonės kodas turi būti skaičius iš 6–12 skaitmenų, neprasidedantis 0.',
  COMPANY_NAME_TAKEN: 'Įmonė tokiu pavadinimu jau yra.',
  ROUTE_NUMBER_TAKEN: 'Maršrutas tokiu numeriu jau yra.',
  PASSWORD_VALID_ERROR: 'Slaptažodį turi sudaryti bent 6 simboliai.',

  ROUTE_NOT_FOUND: 'Maršrutas nerastas.',
  ROUTE_FORBIDDEN: 'Galite redaguoti tik savo įmonės maršrutus.',
  PROFILE_NOT_FOUND: 'Šiai paskyrai nerastas darbuotojo profilis.',
  PROFILE_DELETE_ERROR: 'Paskyra ištrinta, bet darbuotojo profilio ištrinti nepavyko.',
  PERMISSION_ERROR: 'Neturite teisės atlikti šio veiksmo arba duomenys ką tik pasikeitė.',
  SERVER_ERROR: 'Serverio klaida. Bandykite dar kartą.',
  SAVE_OK: 'Duomenys išsaugoti.',
  EMAIL_CONFIRM:
    'Kiti duomenys išsaugoti. El. paštas pasikeis, kai paspausite nuorodą, išsiųstą naujuoju adresu, ir prisijungsite iš naujo.',
} as const;

export const lengthError = (min: number, max: number) =>
  `Lauke gali būti nuo ${min} iki ${max} simbolių.`;

export const authErrors: Readonly<Record<string, string>> = {
  INVALID_LOGIN_CREDENTIALS: 'Neteisingas el. paštas arba slaptažodis.',
  EMAIL_NOT_FOUND: 'Neteisingas el. paštas arba slaptažodis.',
  INVALID_PASSWORD: 'Neteisingas el. paštas arba slaptažodis.',
  EMAIL_EXISTS: 'Vartotojas tokiu el. paštu jau yra.',
  INVALID_EMAIL: 'Netinkamas el. pašto adresas.',
  WEAK_PASSWORD: 'Slaptažodis per silpnas.',
  USER_DISABLED: 'Ši paskyra išjungta.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Per daug bandymų. Pabandykite vėliau.',
  CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Dėl saugumo atsijunkite, prisijunkite iš naujo ir pakartokite.',
  TOKEN_EXPIRED: 'Sesija baigėsi. Prisijunkite iš naujo.',
};

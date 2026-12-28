# Autobusai

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## ! SVARBU

`Bootstrap` ir kiti moduliai kviečiami, bet neįdiegti.

```bash
npm install
```

## Firebase paruošimas

1. Firebase konsolėje įjunkite **Authentication → Email/Password** ir sukurkite **Realtime Database**.
2. `database.rules.json` turinį įkelkite į **Realtime Database → Rules** ir paspauskite **Publish**.
3. Įrašykite `apiUrl` (duombazės šaknies adresas be `/` gale) ir `apiKey` (Web API Key) į
   `src/environments/environment.development.ts` (`ng serve`) ir `src/environments/environment.ts` (`ng build`).

### Duomenų struktūra

| Kelias                | Turinys                                                         | Kas mato           |
| --------------------- | --------------------------------------------------------------- | ------------------ |
| `companies/{id}`      | Įmonė; `employees` ir `routes` saugomi kaip `{ id: true }`      | Įmonės darbuotojai |
| `employees/{uid}`     | Darbuotojas; raktas – Firebase Authentication vartotojo `uid`   | Įmonės darbuotojai |
| `routes/{id}`         | Maršrutas                                                       | Visi               |
| `company_names/{key}` | `{ id, name }` – registracijos sąrašui ir pavadinimo unikalumui | Visi               |
| `route_numbers/{key}` | Maršruto `id` – numerio unikalumui                              | Visi               |

Paskutiniai du mazgai yra pagalbiniai: Realtime Database taisyklės negali ieškoti per visus įrašus,
todėl unikalumas tikrinamas pagal raktą. Raktas gaunamas funkcija `toKey` (`src/app/utils/text.ts`),
o ta pati logika pakartota taisyklėse. Susiję įrašai visada keičiami viena užklausa, todėl
rankiniu būdu konsolėje pridėtas maršrutas ar įmonė turi turėti ir pagalbinį įrašą.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

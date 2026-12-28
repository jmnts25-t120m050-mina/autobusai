Remiantis šiuo projektu https://github.com/jmnts25-t120m050-mina/crm sukurk vartotojo sąsają autobusų maršrutų sistemai. Pakeisk ir išplėsk jį, kad atitiktų šią Firebase Realtime Database duomenų schemą:

Lentelės pavadinimas
Lauko pavadinimas | Validacijos reikalavimai | Lietuviškas pavadinimas | Ryšiai
Prieigos taisyklės

companies.json (Įmonė)
company_name | string, required, unique, 3-30 characters | Įmonės pavadinimas | -
company_code | number, required, 6-12 characters | Įmonės kodas | -
address | string, 3-90 characters | Adresas | -
email | string, email | El. paštas | -
phone | string, starts with +370, 8 digits after | Telefonas | -
employees | employees[] | Darbuotojai | one-to-many su employees.json
routes | routes[] | Maršrutai | one-to-many su routes.json
Gali matyti ir redaguoti tik šios įmonės darbuotojai, trinti - niekas, kurti - tik naujas vartotojas (arba pasirinkti registruodanas iš esamų įmonių sąrašo)

employees.json (Darbuotojas)
email | string, required, unique, email | El. paštas | one-to-one su Firebase authentication (email+password) vartotojais
first_name | string, required, 1-20 characters | Vardas | -
last_name | string, required, 1-20 characters | Pavardė | -
phone | string, starts with +370, 8 digits after | Telefonas | -
company | companies | Įmonė | many-to-one su companies.json
Gali matyti tik šios įmonės darbuotojai, trinti - niekas, redaguoti - tik vartotojas savo darbuotojo profilį, kurti - naujam vartotojui sukuriama automatiškai pagal registracijos formą

routes.json (Maršrutas)
route_number | string, required, unique, 1-4 characters | Maršruto nr. | -
fwd | string[], at least 2 required, 5-30 characters each | Maršrutas pirmyn | -
back | string[], at least 2 required, 5-30 characters each | Maršrutas atgal | -
company | companies | Įmonė | many-to-one su companies.json
Gali matyti visi, redaguoti ir trinti - tik šios įmonės darbuotojai, kurti visi registruoti vartotojai (maršrutas priskiriamas jų įmonei)

Panaudok loading indikatorių kaip crm repo.
Sąsajos navigacijos bare turi būti šie mygtukai:
Naujas autobusas - naujo maršruto kūrimo forma, prieinama tik prisijungus. Galima pridėti ir trinti stoteles skiltyse Maršrutas pirmyn ir Maršrutas atgal, kiekvienoj reikalingos mažiausiai 2 stotelės. Mygtukas "Išsaugoti" išsaugo maršrutą duombazėj. Maršrutas automatiškai prisegamas vartotojo įmonei.
Autobusai - sąrašų maršrutras, prieinamas visiems. Maršrutus suformuok kaip korteles šiam projekte https://github.com/jmnts25-t120m050-mina/notes-app, card-title = route_number ir iš dešinės mygtukai-ikonelės redaguoti ir ištrinti, prieinami tik prisijungusiam TOS PAČIOS ĮMONĖS, KAIP MARŠRUTAS, vartotojui, su atitinkamom realizuotom funkcijom. Stoteles rodyk skiltyse "Pirmyn" (sutrumpinta iš "Maršrutas pirmyn") ir "Atgal" (sutrumpinta iš "Maršrutas atgal"). Paspaudus redaguoti - atidaroma tokia pat forma kaip "Naujas autobusas", bet užpildyta pagal autobuso duomenis ir spaudžiant "Išsaugoti" atitinkamas įrašas redaguojamas duombazėje. Kortelėje paspaudus ištrinti - ištrinamas iš duombazės. Naujo maršruto kortelės, kaip notes-app repo, į skiltį "Autobusai" nedėk. Pridėk paieškos lauką tarp navigacijos baro ir kortelių, į kurį įrašant tekstą bus rodomi (filtruojami) tik maršrutai, kurių stotelių sąraše yra sutapimų pagal šį tekstą. Filtracijai implementuoti gali panaudoti @screenshots.zip archyvą.
Vartotojas - vartotojo-darbuotojo ir įmonės duomenų pakeitimo forma, prieinama tik prisijungus ir rodanti prisijungusį vartotoją. Įmonės maršrutų ir kitų darbuotojų čia nerodyk. Vartotojas gali redaguoti kaip darbuotojo, taip ir savo įmonės duomenis, bet negali prisiskirti kitai įmonei ar keisti slaptažodžio, bet gali ištrinti savo paskyrą (patvirtinimo nereikia).
Panašiai kaip crm repo - Prisijungti/Atsijungti mygtukas. Registracijai formą išplėsk per varnelę "Registruotis", įmonę naujas vartotojas gali sau priskirti iš dropdown sąrašo arba uždėti varnelę "Nauja įmonė" ir užpildyti jos laukus, ji bus sukurta ir priskirta vartotojui.

Atskiru json (ar, jeigu prireiks, kitu) failu parašyk, kaip turi atrodyti Firebase duombazės prieigos taisyklės.
